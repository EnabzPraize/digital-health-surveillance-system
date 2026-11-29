import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Plus, 
  List, 
  Bell, 
  Upload, 
  User, 
  LogOut 
} from 'lucide-react';

const HealthWorkerDashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const navLinks = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, path: '/health-worker-dashboard' },
    { id: 'report', label: 'Report a case', icon: Plus, path: '/data-entry' },
    { id: 'my-cases', label: 'My reported cases', icon: List, path: '/my-cases' },
    { id: 'alerts', label: 'Alerts', icon: Bell, path: '/alerts' },
    { id: 'upload', label: 'Upload lab results', icon: Upload, path: '/upload' },
    { id: 'profile', label: 'My profile', icon: User, path: '/profile' },
  ];

  // Format today's date
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-gray-100">
          <div className="w-3 h-3 bg-green-600 rounded-full"></div>
          <span className="font-bold text-xl text-gray-800">HealthWatch</span>
        </div>
        
        <nav className="flex-1 py-6 px-3 flex flex-col gap-1 overflow-y-auto">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.id}
                onClick={() => navigate(link.path)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  isActive 
                    ? 'bg-green-50 text-green-700 border-l-4 border-green-600' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-green-600' : 'text-gray-400'} />
                <span className="font-medium">{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* 1. TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Health worker dashboard</h1>
              <p className="text-gray-500 mt-1">Lagos General Hospital • {today}</p>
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

          {/* 2. STATS ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Cases I reported</span>
              <span className="text-3xl font-bold text-green-600 mt-2">24</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Pending review</span>
              <span className="text-3xl font-bold text-green-600 mt-2">3</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Verified cases</span>
              <span className="text-3xl font-bold text-green-600 mt-2">19</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Flagged entries</span>
              <span className="text-3xl font-bold text-green-600 mt-2">2</span>
            </div>
          </div>

          {/* 3. TWO COLUMN ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Card: Recent Cases */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-900">Recent cases</h2>
                <button 
                  onClick={() => navigate('/data-entry')}
                  className="flex items-center gap-2 bg-green-50 text-green-700 hover:bg-green-100 px-4 py-2 rounded-lg font-medium transition-colors text-sm"
                >
                  <Plus size={16} />
                  Report new
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                      <th className="px-6 py-4 font-medium">Patient ID</th>
                      <th className="px-6 py-4 font-medium">Disease</th>
                      <th className="px-6 py-4 font-medium">Date</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">Patient #1042</td>
                      <td className="px-6 py-4 text-gray-600">Cholera</td>
                      <td className="px-6 py-4 text-gray-600">May 12</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          Pending
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">Patient #1041</td>
                      <td className="px-6 py-4 text-gray-600">Malaria</td>
                      <td className="px-6 py-4 text-gray-600">May 11</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Verified
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">Patient #1040</td>
                      <td className="px-6 py-4 text-gray-600">Typhoid</td>
                      <td className="px-6 py-4 text-gray-600">May 11</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Verified
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">Patient #1039</td>
                      <td className="px-6 py-4 text-gray-600">COVID-19</td>
                      <td className="px-6 py-4 text-gray-600">May 10</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Flagged
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Card: Quick Report Form */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">Quick report form</h2>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="space-y-4 flex-1">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Patient ID</label>
                    <input 
                      type="text" 
                      placeholder="e.g. PAT-2023-001" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Disease type</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white">
                      <option value="">Select disease</option>
                      <option value="cholera">Cholera</option>
                      <option value="malaria">Malaria</option>
                      <option value="typhoid">Typhoid</option>
                      <option value="covid19">COVID-19</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white">
                      <option value="">Select severity</option>
                      <option value="mild">Mild</option>
                      <option value="moderate">Moderate</option>
                      <option value="severe">Severe</option>
                    </select>
                  </div>
                </div>
                <button className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 rounded-lg transition-colors">
                  Submit report
                </button>
              </div>
            </div>

          </div>

          {/* 4. ALERTS CARD */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Active alerts in your region</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-lg border border-red-100 bg-red-50/30 flex items-start gap-3">
                <div className="mt-1.5 w-2.5 h-2.5 bg-red-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                <div>
                  <h3 className="font-bold text-gray-900">Cholera — Lagos State</h3>
                  <p className="text-gray-600 text-sm mt-1">High risk — 48 new cases this week</p>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-amber-100 bg-amber-50/30 flex items-start gap-3">
                <div className="mt-1.5 w-2.5 h-2.5 bg-amber-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></div>
                <div>
                  <h3 className="font-bold text-gray-900">Malaria — Nationwide</h3>
                  <p className="text-gray-600 text-sm mt-1">Moderate — seasonal spike detected</p>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-amber-100 bg-amber-50/30 flex items-start gap-3">
                <div className="mt-1.5 w-2.5 h-2.5 bg-amber-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></div>
                <div>
                  <h3 className="font-bold text-gray-900">Typhoid — Lagos State</h3>
                  <p className="text-gray-600 text-sm mt-1">Moderate — 12 new cases this week</p>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-green-100 bg-green-50/30 flex items-start gap-3">
                <div className="mt-1.5 w-2.5 h-2.5 bg-green-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                <div>
                  <h3 className="font-bold text-gray-900">COVID-19 — Low risk</h3>
                  <p className="text-gray-600 text-sm mt-1">Stable — continue monitoring</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default HealthWorkerDashboard;
