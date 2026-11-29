import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Shield, Calendar } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';

const MyProfile = () => {
  const { currentUser, userRole } = useAuth();

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  const formatRole = (role) => {
    if (!role) return 'Health Worker';
    return role.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const formattedCreationTime = currentUser?.metadata?.creationTime
    ? new Date(currentUser.metadata.creationTime).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : 'Not available';

  return (
    <DashboardLayout activePath="/profile">
      <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My profile</h1>
              <p className="text-gray-500 mt-1">View and manage your account details</p>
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

          {/* Profile Card */}
          <div className="max-w-[600px] w-full mx-auto">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8 flex flex-col items-center">
              {/* Initials Avatar */}
              <div className="w-24 h-24 rounded-full bg-green-100 text-green-700 text-3xl font-extrabold flex items-center justify-center border-4 border-green-50 shadow-sm mb-6 uppercase">
                {getInitials(currentUser?.email)}
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-6">User Account</h2>
              
              <div className="w-full space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Email Address</p>
                    <p className="text-sm font-medium text-gray-900">{currentUser?.email || 'healthworker@example.com'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <Shield className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Assigned Role</p>
                    <p className="text-sm font-medium text-gray-900">{formatRole(userRole)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Member Since</p>
                    <p className="text-sm font-medium text-gray-900">{formattedCreationTime}</p>
                  </div>
                </div>
              </div>

              {/* Edit Profile Button with Coming Soon tooltip */}
              <div className="relative group w-full">
                <button
                  disabled
                  type="button"
                  className="w-full bg-gray-100 border border-gray-200 text-gray-400 font-medium py-3 rounded-lg flex items-center justify-center gap-2 cursor-not-allowed select-none"
                >
                  Edit Profile
                </button>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-800 text-white text-xs font-medium rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-20">
                  Coming soon
                </div>
              </div>

            </div>
          </div>

        </div>
    </DashboardLayout>
  );
};

export default MyProfile;
