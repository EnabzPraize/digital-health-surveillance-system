import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';

const ALL_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Abuja (FCT)'
];

const AFFECTED_STATES = [
  { state: 'Taraba', disease: 'Cholera', cases: 48, risk: 'High', badgeColor: 'bg-red-50 text-red-700 border-red-100' },
  { state: 'Lagos', disease: 'Typhoid', cases: 27, risk: 'Moderate', badgeColor: 'bg-amber-50 text-amber-700 border-amber-100' },
  { state: 'Rivers', disease: 'Monkeypox', cases: 9, risk: 'High', badgeColor: 'bg-red-50 text-red-700 border-red-100' },
  { state: 'Kebbi', disease: 'Meningitis', cases: 15, risk: 'High', badgeColor: 'bg-red-50 text-red-700 border-red-100' },
  { state: 'Kano', disease: 'Malaria', cases: 89, risk: 'Moderate', badgeColor: 'bg-amber-50 text-amber-700 border-amber-100' },
  { state: 'Oyo', disease: 'Malaria', cases: 54, risk: 'Moderate', badgeColor: 'bg-amber-50 text-amber-700 border-amber-100' },
  { state: 'Borno', disease: 'Tuberculosis', cases: 31, risk: 'Moderate', badgeColor: 'bg-amber-50 text-amber-700 border-amber-100' },
  { state: 'Abuja', disease: 'COVID-19', cases: 22, risk: 'Moderate', badgeColor: 'bg-amber-50 text-amber-700 border-amber-100' }
];

const DISEASE_BREAKDOWN = [
  { name: 'Malaria', cases: 312, barColor: 'bg-amber-500' },
  { name: 'Cholera', cases: 48, barColor: 'bg-red-500' },
  { name: 'Tuberculosis', cases: 31, barColor: 'bg-amber-500' },
  { name: 'Typhoid', cases: 27, barColor: 'bg-amber-500' },
  { name: 'COVID-19', cases: 22, barColor: 'bg-green-500' },
  { name: 'Meningitis', cases: 15, barColor: 'bg-red-500' },
  { name: 'Monkeypox', cases: 9, barColor: 'bg-red-500' }
];

const getStateData = (name) => {
  const isHigh = ['Taraba', 'Lagos', 'Rivers', 'Kebbi'].includes(name);
  const isModerate = ['Kano', 'Oyo', 'Abuja (FCT)', 'Borno'].includes(name);

  let risk = 'Low';
  let colorClass = 'bg-green-300 text-gray-800';
  
  if (isHigh) {
    risk = 'High';
    colorClass = 'bg-red-400 text-white';
  } else if (isModerate) {
    risk = 'Moderate';
    colorClass = 'bg-amber-300 text-gray-800';
  }

  let disease = 'No active outbreak';
  let cases = 0;
  
  const matchName = name === 'Abuja (FCT)' ? 'Abuja' : name;
  const affected = AFFECTED_STATES.find(s => s.state === matchName);

  if (affected) {
    disease = affected.disease;
    cases = affected.cases;
  }

  return { risk, colorClass, disease, cases };
};

const Surveillance = () => {
  const { currentUser } = useAuth();

  const [hoveredState, setHoveredState] = useState(null);

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <DashboardLayout activePath="/surveillance">
      <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* 1. TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Surveillance map</h1>
              <p className="text-gray-500 mt-1">Geographic distribution of disease outbreaks across Nigeria</p>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">
                {currentUser?.email || 'healthworker@example.com'}
              </span>
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 font-bold flex items-center justify-center border border-green-200 uppercase shadow-sm">
                {getInitials(currentUser?.email)}
              </div>
            </div>
          </header>

          {/* 2. SUMMARY STATS ROW (3 cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-start relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <span className="text-gray-500 text-sm font-medium mb-1">States with active outbreaks</span>
              <span className="text-3xl font-extrabold text-red-600 relative z-10">9</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-start relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <span className="text-gray-500 text-sm font-medium mb-1">Total cases mapped</span>
              <span className="text-3xl font-extrabold text-amber-600 relative z-10">501</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-start relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <span className="text-gray-500 text-sm font-medium mb-1">Diseases being tracked</span>
              <span className="text-3xl font-extrabold text-green-600 relative z-10">7</span>
            </div>
          </div>

          {/* 3. TWO COLUMN LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
            
            {/* LEFT COLUMN (60% width) - Grid Map Area */}
            <div className="lg:col-span-6 bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">Nigeria — disease activity map</h2>
                <p className="text-sm text-gray-500 mt-1">Hover over a state to view outbreak details</p>
              </div>

              <div className="flex-1 bg-gray-50 rounded-xl border border-gray-100 p-6 flex items-center justify-center">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 w-full">
                  {ALL_STATES.map((stateName) => {
                    const data = getStateData(stateName);
                    const isHovered = hoveredState === stateName;

                    return (
                      <div 
                        key={stateName}
                        onMouseEnter={() => setHoveredState(stateName)}
                        onMouseLeave={() => setHoveredState(null)}
                        className={`relative h-12 flex items-center justify-center font-bold text-xs sm:text-sm rounded-lg shadow-sm transition-transform duration-200 hover:scale-110 cursor-default ${data.colorClass}`}
                      >
                        <span className="text-center px-1 truncate w-full">{stateName}</span>

                        {/* Tooltip */}
                        {isHovered && (
                          <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-900 text-white text-sm rounded-lg p-3 shadow-xl pointer-events-none">
                            <div className="font-bold border-b border-gray-700 pb-1.5 mb-1.5 text-base">{stateName}</div>
                            <div className="text-gray-300 mb-1">
                              Risk level:{' '}
                              <span className={
                                data.risk === 'High' ? 'text-red-400 font-semibold' 
                                : data.risk === 'Moderate' ? 'text-amber-400 font-semibold' 
                                : 'text-green-400 font-semibold'
                              }>
                                {data.risk}
                              </span>
                            </div>
                            {data.cases > 0 ? (
                              <div className="bg-gray-800 rounded p-2 mt-2">
                                <div className="text-gray-400 text-xs uppercase tracking-wider mb-0.5">Disease</div>
                                <div className="text-white font-medium mb-1.5">{data.disease}</div>
                                <div className="text-gray-400 text-xs uppercase tracking-wider mb-0.5">Cases</div>
                                <div className="text-white font-medium">{data.cases}</div>
                              </div>
                            ) : (
                              <div className="mt-1 text-green-400 font-medium text-xs uppercase tracking-wider">{data.disease}</div>
                            )}
                            <div className="absolute w-3 h-3 bg-gray-900 transform rotate-45 left-1/2 -translate-x-1/2 -bottom-1.5"></div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shadow-sm bg-red-400"></div>
                  <span className="text-gray-700 font-medium">High risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shadow-sm bg-amber-300"></div>
                  <span className="text-gray-700 font-medium">Moderate risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shadow-sm bg-green-300"></div>
                  <span className="text-gray-700 font-medium">Low risk / No outbreak</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (40% width) - Affected States List */}
            <div className="lg:col-span-4 bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col h-[600px]">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center justify-between">
                Affected states
                <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{AFFECTED_STATES.length} active</span>
              </h2>
              
              <div className="space-y-3 overflow-y-auto pr-2 flex-1">
                {AFFECTED_STATES.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-between hover:bg-gray-100 transition-colors cursor-default"
                  >
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900">{item.state}</h4>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="text-gray-600 font-medium text-sm">{item.disease}</span>
                      </div>
                      <span className="text-gray-500 text-sm font-medium">{item.cases} cases reported</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${item.badgeColor}`}>
                      {item.risk}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* 4. DISEASE BREAKDOWN CARD */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 w-full mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Cases by disease</h2>
            <div className="space-y-5">
              {DISEASE_BREAKDOWN.map((d, idx) => {
                const percentage = (d.cases / 312) * 100;
                return (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-gray-800">{d.name}</span>
                      <span className="text-gray-600 font-medium bg-gray-50 px-2 py-0.5 rounded border border-gray-100">{d.cases} cases</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${d.barColor} transition-all duration-1000 ease-out`} 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
    </DashboardLayout>
  );
};

export default Surveillance;
