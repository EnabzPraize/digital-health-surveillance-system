import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plus } from 'lucide-react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import DashboardLayout from '../layouts/DashboardLayout';

const MyCases = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      if (!currentUser?.uid) return;
      try {
        setLoading(true);
        const q = query(
          collection(db, 'cases'),
          where('reportedBy', '==', currentUser.uid)
        );
        const querySnapshot = await getDocs(q);
        const fetchedCases = [];
        querySnapshot.forEach((doc) => {
          fetchedCases.push({ id: doc.id, ...doc.data() });
        });
        setCases(fetchedCases);
      } catch (error) {
        console.error('Error fetching cases:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, [currentUser]);

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  const getStatusBadgeClass = (status) => {
    const lowerStatus = (status || 'pending').toLowerCase();
    if (lowerStatus === 'verified') return 'bg-green-100 text-green-800';
    if (lowerStatus === 'flagged') return 'bg-red-100 text-red-800';
    return 'bg-amber-100 text-amber-800';
  };

  return (
    <DashboardLayout activePath="/my-cases">
      <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My reported cases</h1>
              <p className="text-gray-500 mt-1">View the history and status of cases you have submitted</p>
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

          {/* Table Container */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Submitted Cases</h2>
              <button 
                onClick={() => navigate('/data-entry')}
                className="flex items-center gap-2 bg-green-50 text-green-700 hover:bg-green-100 px-4 py-2 rounded-lg font-medium transition-colors text-sm cursor-pointer"
              >
                <Plus size={16} />
                Report new case
              </button>
            </div>

            {loading ? (
              <div className="p-12 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              </div>
            ) : cases.length === 0 ? (
              <div className="p-12 text-center text-gray-500 font-medium">
                No cases reported yet
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                      <th className="px-6 py-4 font-medium">Patient ID</th>
                      <th className="px-6 py-4 font-medium">Disease</th>
                      <th className="px-6 py-4 font-medium">State</th>
                      <th className="px-6 py-4 font-medium">Severity</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cases.map((c) => (
                      <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{c.patientId}</td>
                        <td className="px-6 py-4 text-gray-600">{c.diseaseType}</td>
                        <td className="px-6 py-4 text-gray-600">{c.state}</td>
                        <td className="px-6 py-4 text-gray-600">{c.severity}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide ${getStatusBadgeClass(c.status)}`}>
                            {c.status || 'pending'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {c.dateReported ? new Date(c.dateReported).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          }) : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
    </DashboardLayout>
  );
};

export default MyCases;
