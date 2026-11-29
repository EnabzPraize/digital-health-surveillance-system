import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map, Bell, Heart, Phone, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PublicDashboard() {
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
    { label: 'Overview', icon: LayoutDashboard, path: '/public-dashboard' },
    { label: 'Outbreak map', icon: Map, path: '/surveillance' },
    { label: 'Alerts', icon: Bell, path: '/alerts' },
    { label: 'Health tips', icon: Heart, path: '/contact' },
    { label: 'Emergency contacts', icon: Phone, path: '/contact' },
  ];

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const getInitials = (email) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50 font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200 flex flex-col justify-between flex-shrink-0 md:h-screen z-10">
        <div>
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-gray-100">
            <div className="w-3 h-3 rounded-full bg-green-600 mr-2"></div>
            <span className="text-xl font-bold text-gray-800">HealthWatch</span>
          </div>
          
          {/* Navigation */}
          <nav className="p-4 space-y-1 flex flex-row overflow-x-auto md:flex-col md:overflow-visible">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`flex items-center flex-shrink-0 px-4 py-3 font-medium transition-colors mr-2 md:mr-0 ${
                    isActive 
                      ? 'text-green-700 bg-green-50 border-b-4 md:border-b-0 md:border-l-4 border-green-600 md:rounded-r-lg' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 md:rounded-lg border-b-4 md:border-b-0 md:border-l-4 border-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2 md:mr-3" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}
            
            {/* Mobile Logout (visible only on small screens in nav area) */}
            <button 
              onClick={handleLogout}
              className="md:hidden flex items-center flex-shrink-0 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors ml-auto border-b-4 border-transparent cursor-pointer"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </nav>
        </div>
        
        {/* Desktop Logout */}
        <div className="p-4 border-t border-gray-100 hidden md:block">
          <button 
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-lg font-medium transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
          
          {/* Top Bar */}
          <header className="flex justify-between items-center">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">Public health overview</h1>
              <p className="text-sm text-gray-500 mt-1">{today}</p>
            </div>
            <div className="flex items-center space-x-3 bg-white px-3 py-2 md:px-4 md:py-2 rounded-full border border-gray-100 shadow-sm">
              <span className="text-sm font-medium text-gray-700 hidden sm:block">
                {currentUser?.email || 'Public User'}
              </span>
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-sm md:text-base">
                {getInitials(currentUser?.email)}
              </div>
            </div>
          </header>

          {/* Alert Banner */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start shadow-sm">
            <div className="w-3 h-3 rounded-full bg-red-600 mt-1.5 mr-3 flex-shrink-0 animate-pulse shadow-sm"></div>
            <p className="text-red-800 text-sm md:text-base font-medium">
              <span className="font-bold">Active alert:</span> Cholera spike in Taraba State — 48 new cases in the last 24 hours.
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-white rounded-xl p-5 md:p-6 border border-gray-100 shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium mb-1">Active outbreaks</h3>
              <p className="text-3xl font-bold text-green-600">4</p>
            </div>
            <div className="bg-white rounded-xl p-5 md:p-6 border border-gray-100 shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium mb-1">Total cases logged</h3>
              <p className="text-3xl font-bold text-green-600">12,480</p>
            </div>
            <div className="bg-white rounded-xl p-5 md:p-6 border border-gray-100 shadow-sm">
              <h3 className="text-gray-500 text-sm font-medium mb-1">States monitored</h3>
              <p className="text-3xl font-bold text-green-600">36</p>
            </div>
          </div>

          {/* Two Column Row: Advisories & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            
            {/* Health Advisories */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Health advisories</h2>
              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div>
                    <h4 className="font-semibold text-gray-800">Cholera</h4>
                    <p className="text-sm text-gray-600 mt-0.5">Avoid untreated water sources</p>
                  </div>
                  <div className="mt-2 sm:mt-0 flex-shrink-0">
                    <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full">
                      Taraba State
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div>
                    <h4 className="font-semibold text-gray-800">Malaria</h4>
                    <p className="text-sm text-gray-600 mt-0.5">Use insecticide-treated nets</p>
                  </div>
                  <div className="mt-2 sm:mt-0 flex-shrink-0">
                    <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">
                      Nationwide
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div>
                    <h4 className="font-semibold text-gray-800">COVID-19</h4>
                    <p className="text-sm text-gray-600 mt-0.5">Vaccines available at health centers</p>
                  </div>
                  <div className="mt-2 sm:mt-0 flex-shrink-0">
                    <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">
                      Low risk
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Outbreak Map Placeholder */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6 flex flex-col">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Outbreak map</h2>
              <div className="flex-1 bg-gray-50 rounded-lg border border-gray-200 flex flex-col items-center justify-center p-6 min-h-[220px]">
                <Map className="w-12 h-12 text-gray-400 mb-3" />
                <span className="text-gray-500 font-medium mb-5 text-center">Nigeria — disease activity</span>
                <div className="flex flex-wrap justify-center gap-3 text-xs font-medium text-gray-600 bg-white px-4 py-2.5 rounded-full shadow-sm border border-gray-100">
                  <div className="flex items-center"><div className="w-2.5 h-2.5 rounded-full bg-red-500 mr-2 shadow-sm"></div>High</div>
                  <div className="flex items-center"><div className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-2 shadow-sm"></div>Moderate</div>
                  <div className="flex items-center"><div className="w-2.5 h-2.5 rounded-full bg-green-500 mr-2 shadow-sm"></div>Low</div>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4 text-center">Full interactive map available on the Outbreak map page</p>
            </div>

          </div>

          {/* Second Two Column Row: Tips & Contacts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            
            {/* Prevention Tips */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Prevention tips</h2>
              <ul className="space-y-3.5">
                {[
                  "Wash hands regularly with soap and water",
                  "Drink only boiled or bottled water",
                  "Sleep under insecticide-treated nets",
                  "Visit a health center if symptoms persist",
                  "Keep your vaccinations up to date"
                ].map((tip, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2 mr-3 flex-shrink-0 shadow-sm"></div>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Emergency Contacts */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Emergency contacts</h2>
              <div className="space-y-3">
                {[
                  { name: "NCDC hotline", number: "0800-970000-10" },
                  { name: "Emergency services", number: "112" },
                  { name: "Lagos State health", number: "08023169485" },
                  { name: "WHO Nigeria office", number: "+234 9 461 4920" }
                ].map((contact, idx) => (
                  <div key={idx} className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center mr-3.5 flex-shrink-0 border border-green-200">
                      <Phone className="w-4 h-4 text-green-700" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-800">{contact.name}</h4>
                    </div>
                    <div>
                      <span className="text-sm font-bold text-green-700 tracking-wide">{contact.number}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
