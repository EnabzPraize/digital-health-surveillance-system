import React, { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { Mail, Shield, Calendar, User } from 'lucide-react';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';

const MyProfile = () => {
  const { currentUser, userRole } = useAuth();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (!currentUser?.uid) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const snap = await getDoc(doc(db, 'users', currentUser.uid));
        if (snap.exists() && snap.data().name) {
          setName(snap.data().name);
        }
      } catch (err) {
        console.error('Error loading profile:', err);
        setErrorMsg('Failed to load profile details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [currentUser?.uid]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Display name cannot be empty.');
      return;
    }

    try {
      setSaving(true);
      await updateDoc(doc(db, 'users', currentUser.uid), {
        name: name.trim(),
      });
      setName(name.trim());
      setSuccessMsg('Display name updated successfully.');
    } catch (err) {
      console.error('Error updating profile:', err);
      setErrorMsg('Failed to update display name. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const getInitials = (displayName, email) => {
    const source = displayName?.trim() || email;
    if (!source) return 'HW';
    const parts = source.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return source.substring(0, 2).toUpperCase();
  };

  const formatRole = (role) => {
    if (!role) return 'Public';
    return role.split('_').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const formattedCreationTime = currentUser?.metadata?.creationTime
    ? new Date(currentUser.metadata.creationTime).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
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
              {name || currentUser?.email || 'User'}
            </span>
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 font-bold flex items-center justify-center border border-green-200 uppercase">
              {getInitials(name, currentUser?.email)}
            </div>
          </div>
        </header>

        {/* Profile Card */}
        <div className="max-w-[600px] w-full mx-auto">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8 flex flex-col items-center">
            {/* Initials Avatar */}
            <div className="w-24 h-24 rounded-full bg-green-100 text-green-700 text-3xl font-extrabold flex items-center justify-center border-4 border-green-50 shadow-sm mb-6 uppercase">
              {getInitials(name, currentUser?.email)}
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-6">User Account</h2>

            <div className="w-full space-y-4 mb-6">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Email Address</p>
                  <p className="text-sm font-medium text-gray-900">{currentUser?.email || '—'}</p>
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

            {successMsg && (
              <div className="w-full mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {successMsg}
              </div>
            )}

            {errorMsg && (
              <div className="w-full mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="w-full space-y-4">
              <div>
                <label
                  htmlFor="display-name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Display name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="display-name"
                    type="text"
                    required
                    disabled={loading}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={loading ? 'Loading...' : 'Enter your display name'}
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving || loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyProfile;
