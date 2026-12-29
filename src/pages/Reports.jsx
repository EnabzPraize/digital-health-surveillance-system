import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';

const toYMD = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getPresetRange = (type) => {
  const today = new Date();
  const to = toYMD(today);
  if (type === 'Daily Report') {
    return { from: to, to };
  }
  if (type === 'Weekly Summary') {
    const past = new Date(today);
    past.setDate(today.getDate() - 7);
    return { from: toYMD(past), to };
  }
  const past = new Date(today);
  past.setDate(today.getDate() - 30);
  return { from: toYMD(past), to };
};

const Reports = () => {
  const { currentUser, userRole } = useAuth();

  const initialRange = getPresetRange('Weekly Summary');
  const [reportType, setReportType] = useState('Weekly Summary');
  const [diseaseFilter, setDiseaseFilter] = useState('All Diseases');
  const [dateFrom, setDateFrom] = useState(initialRange.from);
  const [dateTo, setDateTo] = useState(initialRange.to);
  const [showPreview, setShowPreview] = useState(false);

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCases = async () => {
      if (!currentUser?.uid) {
        setLoading(false);
        return;
      }

      if (userRole !== 'admin' && userRole !== 'health_worker') {
        setCases([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');
        const q =
          userRole === 'admin'
            ? collection(db, 'cases')
            : query(collection(db, 'cases'), where('reportedBy', '==', currentUser.uid));

        const snap = await getDocs(q);
        setCases(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error('Error fetching cases for reports:', err);
        setError('Failed to load case data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, [currentUser?.uid, userRole]);

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  const handleReportTypeChange = (e) => {
    const nextType = e.target.value;
    setReportType(nextType);
    if (nextType !== 'Disease-specific Report') {
      const range = getPresetRange(nextType);
      setDateFrom(range.from);
      setDateTo(range.to);
    }
  };

  const handleGenerate = () => {
    setShowPreview(true);
  };

  const handleExport = () => {
    if (!showPreview) {
      setShowPreview(true);
    }
    setTimeout(() => {
      window.print();
    }, 50);
  };

  const filteredCases = cases.filter((c) => {
    const d = c.dateReported || '';
    if (dateFrom && d < dateFrom) return false;
    if (dateTo && d > dateTo) return false;
    if (
      diseaseFilter !== 'All Diseases' &&
      (c.diseaseType || '').toLowerCase() !== diseaseFilter.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  const totalCount = filteredCases.length;
  const pendingCount = filteredCases.filter((c) => c.status === 'pending').length;
  const verifiedCount = filteredCases.filter((c) => c.status === 'verified').length;
  const flaggedCount = filteredCases.filter((c) => c.status === 'flagged').length;

  const diseaseRowsMap = {};
  filteredCases.forEach((c) => {
    const disease = c.diseaseType || 'Unknown';
    if (!diseaseRowsMap[disease]) {
      diseaseRowsMap[disease] = {
        disease,
        cases: 0,
        states: new Set(),
        verified: 0,
      };
    }
    diseaseRowsMap[disease].cases += 1;
    if (c.state) {
      diseaseRowsMap[disease].states.add(c.state);
    }
    if (c.status === 'verified') {
      diseaseRowsMap[disease].verified += 1;
    }
  });

  const diseaseRows = Object.values(diseaseRowsMap)
    .map((row) => ({
      disease: row.disease,
      cases: row.cases,
      states: Array.from(row.states).join(', ') || '—',
      verified: row.verified,
    }))
    .sort((a, b) => b.cases - a.cases);

  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <DashboardLayout activePath="/reports">
      <div className="p-8 max-w-7xl mx-auto space-y-8 print:p-0">
          
          {/* 1. TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
              <p className="text-gray-500 mt-1">Generate and export disease surveillance reports</p>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">
                {currentUser?.email || 'healthworker@example.com'}
              </span>
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 font-bold flex items-center justify-center border border-green-200 uppercase">
                {getInitials(currentUser?.email)}
              </div>
            </div>
          </header>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm print:hidden">
              {error}
            </div>
          )}

          {/* 2. REPORT GENERATOR CARD */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 print:hidden">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Generate a report</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Report type</label>
                  <select 
                    value={reportType}
                    onChange={handleReportTypeChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white"
                  >
                    <option value="Daily Report">Daily Report</option>
                    <option value="Weekly Summary">Weekly Summary</option>
                    <option value="Monthly Summary">Monthly Summary</option>
                    <option value="Disease-specific Report">Disease-specific Report</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Disease filter</label>
                  <select 
                    value={diseaseFilter}
                    onChange={(e) => setDiseaseFilter(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white"
                  >
                    <option value="All Diseases">All Diseases</option>
                    <option value="Cholera">Cholera</option>
                    <option value="Malaria">Malaria</option>
                    <option value="Typhoid">Typhoid</option>
                    <option value="COVID-19">COVID-19</option>
                    <option value="Tuberculosis">Tuberculosis</option>
                    <option value="Measles">Measles</option>
                    <option value="Meningitis">Meningitis</option>
                    <option value="Lassa fever">Lassa fever</option>
                    <option value="Monkeypox">Monkeypox</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase text-gray-400 font-semibold mb-0.5">From</span>
                      <input 
                        type="date" 
                        value={dateFrom}
                        onChange={(e) => setDateFrom(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-sm"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase text-gray-400 font-semibold mb-0.5">To</span>
                      <input 
                        type="date" 
                        value={dateTo}
                        onChange={(e) => setDateTo(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors text-center cursor-pointer disabled:opacity-60"
                >
                  {loading ? 'Loading cases...' : 'Generate report'}
                </button>
                <button
                  onClick={handleExport}
                  disabled={loading}
                  className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg border border-gray-300 transition-colors text-center cursor-pointer disabled:opacity-60"
                >
                  Export as PDF
                </button>
              </div>
            </div>
          </div>

          {/* 3. REPORT PREVIEW CARD */}
          {showPreview && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-6 print:border-0 print:shadow-none print:p-0">
              {/* Print-only header */}
              <div className="hidden print:block border-b border-gray-200 pb-4 mb-4">
                <h1 className="text-2xl font-bold text-gray-900">HealthWatch Nigeria — Surveillance Report</h1>
                <p className="text-sm text-gray-500 mt-1">Generated on {generatedDate}</p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">Report preview</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Previewing <span className="font-semibold text-gray-700">{reportType}</span> ({diseaseFilter}) from <span className="font-semibold text-gray-700">{dateFrom || 'N/A'}</span> to <span className="font-semibold text-gray-700">{dateTo || 'N/A'}</span>
                </p>
              </div>

              {/* Summary Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Total</span>
                  <span className="block text-2xl font-bold text-gray-900 mt-1">{totalCount}</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Pending</span>
                  <span className="block text-2xl font-bold text-amber-600 mt-1">{pendingCount}</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Verified</span>
                  <span className="block text-2xl font-bold text-green-600 mt-1">{verifiedCount}</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Flagged</span>
                  <span className="block text-2xl font-bold text-red-600 mt-1">{flaggedCount}</span>
                </div>
              </div>

              {/* Preview Table */}
              {diseaseRows.length === 0 ? (
                <div className="border border-gray-100 rounded-lg p-8 text-center text-gray-500 text-sm">
                  No cases match these filters
                </div>
              ) : (
                <div className="overflow-x-auto border border-gray-100 rounded-lg">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
                        <th className="px-6 py-3 font-semibold">Disease</th>
                        <th className="px-6 py-3 font-semibold">Cases</th>
                        <th className="px-6 py-3 font-semibold">States affected</th>
                        <th className="px-6 py-3 font-semibold">Verified count</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {diseaseRows.map((row, idx) => (
                        <tr 
                          key={row.disease} 
                          className={idx % 2 === 1 ? 'bg-gray-50/50 hover:bg-gray-50 transition-colors' : 'bg-white hover:bg-gray-50 transition-colors'}
                        >
                          <td className="px-6 py-4 font-semibold text-gray-900">{row.disease}</td>
                          <td className="px-6 py-4 text-gray-600">{row.cases}</td>
                          <td className="px-6 py-4 text-gray-600">{row.states}</td>
                          <td className="px-6 py-4 text-green-700 font-semibold">{row.verified}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

        </div>
    </DashboardLayout>
  );
};

export default Reports;
