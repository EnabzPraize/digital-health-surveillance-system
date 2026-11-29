import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FileText, Download } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';

const Reports = () => {
  const { currentUser } = useAuth();

  // Generator filter states
  const [reportType, setReportType] = useState('Weekly Summary');
  const [diseaseFilter, setDiseaseFilter] = useState('All Diseases');
  const [dateFrom, setDateFrom] = useState('2026-05-01');
  const [dateTo, setDateTo] = useState('2026-05-15');
  const [showPreview, setShowPreview] = useState(false);

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  const handleGenerate = () => {
    setShowPreview(true);
  };

  const handleExport = () => {
    alert('PDF Export feature is coming soon!');
  };

  return (
    <DashboardLayout activePath="/reports">
      <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* 1. TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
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

          {/* 2. REPORT GENERATOR CARD */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Generate a report</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Report type</label>
                  <select 
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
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
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors text-center cursor-pointer"
                >
                  Generate report
                </button>
                <button
                  onClick={handleExport}
                  className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg border border-gray-300 transition-colors text-center cursor-pointer"
                >
                  Export as PDF
                </button>
              </div>
            </div>
          </div>

          {/* 3. REPORT PREVIEW CARD */}
          {showPreview && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Report preview</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Previewing <span className="font-semibold text-gray-700">{reportType}</span> ({diseaseFilter}) from <span className="font-semibold text-gray-700">{dateFrom || 'N/A'}</span> to <span className="font-semibold text-gray-700">{dateTo || 'N/A'}</span>
                </p>
              </div>

              {/* Summary Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Total cases</span>
                  <span className="block text-2xl font-bold text-gray-900 mt-1">127</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Active cases</span>
                  <span className="block text-2xl font-bold text-amber-600 mt-1">43</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Recovered</span>
                  <span className="block text-2xl font-bold text-green-600 mt-1">79</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">Deaths</span>
                  <span className="block text-2xl font-bold text-red-600 mt-1">5</span>
                </div>
              </div>

              {/* Preview Table */}
              <div className="overflow-x-auto border border-gray-100 rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
                      <th className="px-6 py-3 font-semibold">Disease</th>
                      <th className="px-6 py-3 font-semibold">Cases</th>
                      <th className="px-6 py-3 font-semibold">States affected</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {[
                      { disease: 'Cholera', cases: 48, states: 'Taraba, Lagos', status: 'Active' },
                      { disease: 'Malaria', cases: 312, states: 'Nationwide', status: 'Active' },
                      { disease: 'Typhoid', cases: 27, states: 'Lagos', status: 'Active' },
                      { disease: 'Measles', cases: 61, states: 'Kano', status: 'Resolved' },
                      { disease: 'COVID-19', cases: 89, states: 'Nationwide', status: 'Resolved' },
                    ].map((row, idx) => (
                      <tr 
                        key={row.disease} 
                        className={idx % 2 === 1 ? 'bg-gray-50/50 hover:bg-gray-50 transition-colors' : 'bg-white hover:bg-gray-50 transition-colors'}
                      >
                        <td className="px-6 py-4 font-semibold text-gray-900">{row.disease}</td>
                        <td className="px-6 py-4 text-gray-600">{row.cases}</td>
                        <td className="px-6 py-4 text-gray-600">{row.states}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            row.status === 'Active' ? 'bg-red-50 text-red-700 border-red-100' : 'bg-green-50 text-green-700 border-green-100'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. RECENT REPORTS LIST */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-6">
            <h2 className="text-lg font-bold text-gray-900">Recent reports</h2>
            <div className="divide-y divide-gray-100">
              {[
                { name: 'Weekly Summary Report', date: 'May 10, 2026', type: 'Weekly' },
                { name: 'Daily Report', date: 'May 12, 2026', type: 'Daily' },
                { name: 'Monthly Summary', date: 'April 30, 2026', type: 'Monthly' },
                { name: 'Disease-specific: Cholera', date: 'May 8, 2026', type: 'Disease-specific' },
                { name: 'Weekly Summary Report', date: 'May 3, 2026', type: 'Weekly' }
              ].map((report, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-50 rounded-lg text-green-600 shrink-0">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{report.name}</h4>
                      <p className="text-gray-500 text-xs mt-0.5">Generated on {report.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      report.type === 'Daily' 
                        ? 'bg-blue-50 text-blue-700' 
                        : report.type === 'Weekly' 
                        ? 'bg-indigo-50 text-indigo-700' 
                        : report.type === 'Monthly' 
                        ? 'bg-purple-50 text-purple-700' 
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {report.type}
                    </span>
                    <button
                      onClick={() => alert('Download feature is coming soon!')}
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <Download size={14} />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
    </DashboardLayout>
  );
};

export default Reports;
