import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Database, 
  BarChart2, 
  Bell, 
  FileText, 
  Map, 
  Settings, 
  Plus, 
  List, 
  Upload, 
  User, 
  LogOut,
  Phone,
  HeartPulse,
  Menu,
  X
} from 'lucide-react';

export default function DashboardLayout({ children, activePath }) {
  const { userRole, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const currentPath = activePath || `${location.pathname}${location.search}`;

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const getLinks = () => {
    switch (userRole) {
      case 'admin':
        return [
          { label: 'Dashboard', path: '/admin-dashboard', icon: LayoutDashboard },
          { label: 'Manage users', path: '/admin?tab=users', icon: Users },
          { label: 'All cases', path: '/admin?tab=cases', icon: Database },
          { label: 'Analytics', path: '/admin?tab=analytics', icon: BarChart2 },
          { label: 'Alerts', path: '/alerts', icon: Bell },
          { label: 'Reports', path: '/reports', icon: FileText },
          { label: 'Surveillance map', path: '/surveillance', icon: Map },
          { label: 'Settings', path: '/admin?tab=settings', icon: Settings },
        ];
      case 'health_worker':
        return [
          { label: 'Overview', path: '/health-worker-dashboard', icon: LayoutDashboard },
          { label: 'Report a case', path: '/data-entry', icon: Plus },
          { label: 'My reported cases', path: '/my-cases', icon: List },
          { label: 'Alerts', path: '/alerts', icon: Bell },
          { label: 'Reports', path: '/reports', icon: FileText },
          { label: 'Surveillance map', path: '/surveillance', icon: Map },
          { label: 'Upload lab results', path: '/upload', icon: Upload },
          { label: 'My profile', path: '/profile', icon: User },
        ];
      case 'public':
      default:
        return [
          { label: 'Overview', path: '/public-dashboard', icon: LayoutDashboard },
          { label: 'Outbreak map', path: '/surveillance', icon: Map },
          { label: 'Alerts', path: '/alerts', icon: Bell },
          { label: 'Health tips', path: '/health-tips', icon: HeartPulse },
          { label: 'Emergency contacts', path: '/emergency-contacts', icon: Phone },
        ];
    }
  };

  const links = getLinks();

  const isLinkActive = (path) => {
    if (currentPath === path || location.pathname === path) return true;
    
    // Check if matching path without query params for exact match fallback
    const pathNoQuery = path.split('?')[0];
    const activePathNoQuery = currentPath ? currentPath.split('?')[0] : '';
    
    if (pathNoQuery === activePathNoQuery && pathNoQuery === '/admin') {
      const getTab = (url) => {
        const params = new URLSearchParams(url.includes('?') ? url.split('?')[1] : '');
        return params.get('tab') || 'users';
      };
      return getTab(path) === getTab(currentPath);
    }
    
    return false;
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white">
      {/* Title / Logo */}
      <div className="p-6 flex items-center gap-3 border-b border-gray-100 flex-shrink-0">
        <div className="w-3 h-3 bg-green-600 rounded-full"></div>
        <span className="font-bold text-xl text-gray-800 tracking-tight">HealthWatch</span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-6 px-3 flex flex-col gap-1 overflow-y-auto">
        {links.map((link, idx) => {
          const Icon = link.icon;
          const active = isLinkActive(link.path);
          return (
            <button
              key={idx}
              onClick={() => {
                navigate(link.path);
                setIsMobileOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors cursor-pointer w-full ${
                active
                  ? 'bg-green-50 text-green-700 border-l-4 border-green-600 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent font-medium'
              }`}
            >
              <Icon size={20} className={active ? 'text-green-600' : 'text-gray-400'} />
              <span className="text-sm">{link.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200 flex-shrink-0">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer font-medium"
        >
          <LogOut size={20} />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden print:h-auto print:overflow-visible print:bg-white">
      {/* Desktop Sidebar (Persistent) */}
      <aside className="w-[200px] bg-white border-r border-gray-200 hidden md:flex flex-col flex-shrink-0 h-full print:hidden">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer (Overlay and Menu) */}
      {/* Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Drawer */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 w-[200px] bg-white z-50 shadow-2xl transition-transform duration-300 transform md:hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close Button Inside Drawer */}
        <div className="absolute top-4 right-4 z-50">
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden print:h-auto print:overflow-visible">
        {/* Mobile Top Bar */}
        <header className="flex md:hidden items-center justify-between px-4 py-3 bg-white border-b border-gray-200 flex-shrink-0 print:hidden">
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-green-600 rounded-full"></div>
            <span className="font-bold text-lg text-gray-800 tracking-tight">HealthWatch</span>
          </div>

          <div className="w-10"></div> {/* Empty spacer for centering logo */}
        </header>

        {/* Children Render Area */}
        <main className="flex-1 overflow-y-auto bg-gray-50 print:overflow-visible print:bg-white">
          {children}
        </main>
      </div>
    </div>
  );
}
