import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';

const ALERTS_DATA = [
  {
    id: 1,
    disease: 'Cholera',
    location: 'Taraba State',
    severity: 'High',
    status: 'Active',
    cases: '48 new cases',
    date: 'May 12, 2026',
    description: 'Unusual spike in cholera cases detected. Residents advised to avoid untreated water sources.'
  },
  {
    id: 2,
    disease: 'Malaria',
    location: 'Nationwide',
    severity: 'Moderate',
    status: 'Active',
    cases: '312 new cases',
    date: 'May 10, 2026',
    description: 'Seasonal malaria spike detected across multiple states. Use insecticide-treated nets.'
  },
  {
    id: 3,
    disease: 'Typhoid',
    location: 'Lagos State',
    severity: 'Moderate',
    status: 'Active',
    cases: '27 new cases',
    date: 'May 9, 2026',
    description: 'Rising typhoid cases in Lagos. Avoid contaminated food and water sources.'
  },
  {
    id: 4,
    disease: 'Meningitis',
    location: 'Kebbi State',
    severity: 'High',
    status: 'Active',
    cases: '15 new cases',
    date: 'May 8, 2026',
    description: 'Meningitis outbreak confirmed in Kebbi State. Vaccination campaign underway.'
  },
  {
    id: 5,
    disease: 'Measles',
    location: 'Kano State',
    severity: 'Moderate',
    status: 'Resolved',
    cases: '61 total cases',
    date: 'April 28, 2026',
    description: 'Measles outbreak contained following emergency vaccination. Situation now resolved.'
  },
  {
    id: 6,
    disease: 'COVID-19',
    location: 'Nationwide',
    severity: 'Low',
    status: 'Resolved',
    cases: '89 total cases',
    date: 'April 20, 2026',
    description: 'Minor COVID-19 uptick has been contained. Continue standard precautions.'
  },
  {
    id: 7,
    disease: 'Monkeypox',
    location: 'Rivers State',
    severity: 'High',
    status: 'Active',
    cases: '9 new cases',
    date: 'May 11, 2026',
    description: 'Monkeypox cases confirmed in Rivers State. Contact tracing in progress.'
  }
];

const Alerts = () => {
  const { currentUser } = useAuth();
  const [filter, setFilter] = useState('All');

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  // Filter functionality
  const filteredAlerts = ALERTS_DATA.filter((alert) => {
    if (filter === 'All') return true;
    if (filter === 'Active') return alert.status === 'Active';
    if (filter === 'Resolved') return alert.status === 'Resolved';
    if (filter === 'High Risk') return alert.severity === 'High';
    if (filter === 'Moderate') return alert.severity === 'Moderate';
    if (filter === 'Low Risk') return alert.severity === 'Low';
    return true;
  });

  return (
    <DashboardLayout activePath="/alerts">
      <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* 1. TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Health alerts</h1>
              <p className="text-gray-500 mt-1">Active and recent outbreak notifications across Nigeria</p>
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

          {/* 2. SUMMARY STATS ROW (3 cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Active alerts</span>
              <span className="text-3xl font-bold text-red-600 mt-2">4</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">States affected</span>
              <span className="text-3xl font-bold text-amber-600 mt-2">9</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Resolved this month</span>
              <span className="text-3xl font-bold text-green-600 mt-2">12</span>
            </div>
          </div>

          {/* 3. FILTER BAR */}
          <div className="flex flex-wrap gap-2 items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
            {['All', 'Active', 'Resolved', 'High Risk', 'Moderate', 'Low Risk'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  filter === f
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* 4. ALERTS LIST */}
          <div className="space-y-4">
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert) => {
                const borderClass = alert.severity === 'High' 
                  ? 'border-l-4 border-red-500' 
                  : alert.severity === 'Moderate' 
                  ? 'border-l-4 border-amber-500' 
                  : 'border-l-4 border-green-500';

                const statusBadgeClass = alert.status === 'Active'
                  ? 'bg-red-50 text-red-700 border-red-100'
                  : 'bg-green-50 text-green-700 border-green-100';

                const severityBadgeClass = alert.severity === 'High'
                  ? 'bg-red-100 text-red-800'
                  : alert.severity === 'Moderate'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-green-100 text-green-800';

                return (
                  <div 
                    key={alert.id} 
                    className={`bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:shadow-md ${borderClass}`}
                  >
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-bold text-lg text-gray-900">{alert.disease}</h3>
                        <span className="text-gray-400 text-sm">•</span>
                        <span className="text-gray-600 text-sm font-medium">{alert.location}</span>
                        <span className="text-gray-300 text-sm">|</span>
                        <span className="text-gray-500 text-xs">{alert.date}</span>
                      </div>

                      <p className="text-gray-600 text-sm leading-relaxed">{alert.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusBadgeClass}`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${alert.status === 'Active' ? 'bg-red-500' : 'bg-green-500'}`}></span>
                          {alert.status}
                        </span>

                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${severityBadgeClass}`}>
                          {alert.severity} Severity
                        </span>

                        <span className="text-gray-600 font-semibold bg-gray-100 px-2.5 py-0.5 rounded-md text-xs">
                          {alert.cases}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 w-full md:w-auto">
                      <button 
                        onClick={() => alert(`Details for ${alert.disease} alert in ${alert.location}`)}
                        className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer text-center"
                      >
                        View details
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
                <p className="text-gray-500 font-medium">No alerts matches the selected filter.</p>
              </div>
            )}
          </div>

          {/* 5. FOOTER NOTE */}
          <footer className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-400 text-center md:text-left">
              Alerts are updated in real time based on reported case data. Contact NCDC on 0800-970000-10 for emergencies.
            </p>
          </footer>

        </div>
    </DashboardLayout>
  );
};

export default Alerts;
