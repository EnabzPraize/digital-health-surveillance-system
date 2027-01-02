import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db } from '../firebase';
import DashboardLayout from '../layouts/DashboardLayout';

const AdminDashboard = () => {
  const { currentUser } = useAuth();

  // ── Stats state ────────────────────────────────────────────────────────────
  const [stats, setStats] = useState({
    totalCases: 0,
    activeOutbreaks: 0,
    pendingVerifications: 0,
    registeredUsers: 0,
  });
  const [statsLoading, setStatsLoading] = useState(true);

  // ── Pending cases for bottom list ──────────────────────────────────────────
  const [pendingCases, setPendingCases] = useState([]);
  const [pendingLoading, setPendingLoading] = useState(true);

  // ── Recent users ───────────────────────────────────────────────────────────
  const [recentUsers, setRecentUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);

  // ── Weekly bar chart data ──────────────────────────────────────────────────
  const [weeklyData, setWeeklyData] = useState([]);
  const [adminName, setAdminName] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (!currentUser?.uid) return;
      try {
        const snap = await getDoc(doc(db, 'users', currentUser.uid));
        if (snap.exists() && snap.data().name) {
          setAdminName(snap.data().name);
        }
      } catch (err) {
        console.error('Error fetching admin profile:', err);
      }
    };
    fetchProfile();
  }, [currentUser?.uid]);

  // ── Fetch all stats ────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStatsLoading(true);

        // Total cases
        const casesSnap = await getDocs(collection(db, 'cases'));
        const allCases = casesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
        const totalCases = allCases.length;

        // Active outbreaks: alerts with status == 'active'
        const alertsSnap = await getDocs(
          query(collection(db, 'alerts'), where('status', '==', 'active'))
        );
        const activeOutbreaks = alertsSnap.size;

        // Pending verifications: pending only
        const pendingVerifications = allCases.filter(
          (c) => c.status === 'pending'
        ).length;

        // Registered users
        const usersSnap = await getDocs(collection(db, 'users'));
        const registeredUsers = usersSnap.size;

        setStats({ totalCases, activeOutbreaks, pendingVerifications, registeredUsers });

        // ── Weekly case bar chart (cases per day last 7 days) ────────────────
        const now = new Date();
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const weekly = Array.from({ length: 7 }, (_, i) => {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - i));
          return {
            label: days[d.getDay()],
            year: d.getFullYear(),
            month: d.getMonth(),
            dayNum: d.getDate(),
            key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
            count: 0,
          };
        });

        allCases.forEach((c) => {
          if (typeof c.dateReported !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(c.dateReported)) {
            return;
          }
          const [y, m, d] = c.dateReported.split('-').map(Number);
          const parsed = new Date(y, m - 1, d);
          const idx = weekly.findIndex(
            (w) =>
              w.year === parsed.getFullYear() &&
              w.month === parsed.getMonth() &&
              w.dayNum === parsed.getDate()
          );
          if (idx !== -1) weekly[idx].count++;
        });

        const maxCount = Math.max(...weekly.map((w) => w.count), 1);
        setWeeklyData(
          weekly.map((w) => ({
            ...w,
            pct: w.count === 0 ? 0 : Math.max(Math.round((w.count / maxCount) * 100), 8),
          }))
        );

        // ── Recent users (up to 4) ────────────────────────────────────────────
        const usersArr = usersSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .slice(0, 4);
        setRecentUsers(usersArr);
        setUsersLoading(false);
      } catch (err) {
        console.error('Error fetching stats:', err);
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStats();
  }, []);

  // ── Fetch pending cases (limit 4) ─────────────────────────────────────────
  useEffect(() => {
    const fetchPending = async () => {
      try {
        setPendingLoading(true);
        const q = query(
          collection(db, 'cases'),
          where('status', '==', 'pending'),
          orderBy('createdAt', 'desc'),
          limit(4)
        );
        const snap = await getDocs(q);
        const fetched = snap.docs.map((d) => ({
          id: d.id,
          patientId: d.data().patientId || d.id,
          disease: d.data().diseaseType || d.data().disease || 'Unknown',
          state: d.data().state || '-',
          date: d.data().dateReported || '-',
          status: d.data().status || 'pending',
        }));
        setPendingCases(fetched);
      } catch (err) {
        console.error('Error fetching pending cases:', err);
      } finally {
        setPendingLoading(false);
      }
    };

    fetchPending();
  }, []);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const displayName = adminName || currentUser?.email || 'Admin';

  const getInitials = (nameOrEmail) => {
    if (!nameOrEmail) return 'A';
    const parts = nameOrEmail.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return nameOrEmail.substring(0, 2).toUpperCase();
  };

  const formatRole = (role) => {
    if (!role) return 'Public';
    return role.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const avatarColors = [
    'bg-blue-100 text-blue-700',
    'bg-purple-100 text-purple-700',
    'bg-pink-100 text-pink-700',
    'bg-gray-200 text-gray-700',
    'bg-teal-100 text-teal-700',
  ];

  // ══════════════════════════════════════════════════════════════════════════
  return (
    <DashboardLayout activePath="/admin-dashboard">
      <div className="p-8 max-w-7xl mx-auto space-y-8">

          {/* ── TOP BAR ─────────────────────────────────────────────────── */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">System overview</h1>
              <p className="text-gray-500 mt-1">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                })} - all 36 states and FCT
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">
                {displayName}
              </span>
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 font-bold flex items-center justify-center border border-amber-200">
                {getInitials(displayName)}
              </div>
            </div>
          </header>

          {/* ── STATS ROW ───────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                label: 'Total cases',
                value: statsLoading ? null : stats.totalCases.toLocaleString(),
                color: 'text-green-600',
              },
              {
                label: 'Active outbreaks',
                value: statsLoading ? null : stats.activeOutbreaks.toLocaleString(),
                color: 'text-red-600',
              },
              {
                label: 'Pending verifications',
                value: statsLoading ? null : stats.pendingVerifications.toLocaleString(),
                color: 'text-amber-600',
              },
              {
                label: 'Registered users',
                value: statsLoading ? null : stats.registeredUsers.toLocaleString(),
                color: 'text-green-600',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col"
              >
                <span className="text-gray-500 text-sm font-medium">{stat.label}</span>
                {stat.value === null ? (
                  <div className="mt-2">
                    <Loader2 className="w-6 h-6 animate-spin text-gray-300" />
                  </div>
                ) : (
                  <span className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</span>
                )}
              </div>
            ))}
          </div>

          {/* ── TWO COLUMN ROW ──────────────────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Recent users */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-900">Recent users</h2>
                <Link
                  to="/admin"
                  className="text-sm font-medium text-green-600 hover:text-green-700 bg-green-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  View all
                </Link>
              </div>
              <div className="p-2 flex-1">
                {usersLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-green-600" />
                  </div>
                ) : recentUsers.length === 0 ? (
                  <p className="text-center text-gray-500 py-8 text-sm">No users found.</p>
                ) : (
                  recentUsers.map((user, idx) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${avatarColors[idx % avatarColors.length]}`}
                        >
                          {(user.name || user.email || '??')
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .substring(0, 2)
                            .toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{user.name || user.email}</p>
                          <p className="text-sm text-gray-500">{formatRole(user.role)}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          (user.status || 'active').toLowerCase() === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {(user.status || 'Active').charAt(0).toUpperCase() +
                          (user.status || 'active').slice(1)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Cases this week - dynamic bar chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">Cases this week</h2>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-end">
                {statsLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin text-green-600" />
                  </div>
                ) : weeklyData.every((d) => d.count === 0) ? (
                  <div className="flex items-center justify-center h-64">
                    <p className="text-sm text-gray-500">No cases this week</p>
                  </div>
                ) : (
                  <div className="h-64 flex items-end justify-between gap-2 pt-6">
                    {weeklyData.map((day) => (
                      <div key={day.key} className="flex flex-col items-center justify-end gap-2 w-full h-full">
                        <span className="text-xs font-semibold text-gray-700">{day.count}</span>
                        <div
                          className="w-full bg-green-600 rounded-t-sm transition-all duration-500"
                          style={{ height: `${day.pct}%` }}
                        ></div>
                        <span className="text-xs text-gray-500">{day.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── PENDING VERIFICATIONS CARD ───────────────────────────────── */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Cases pending verification</h2>
              <Link
                to="/admin"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
              >
                View all
              </Link>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingLoading ? (
                <div className="col-span-2 flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-green-600" />
                </div>
              ) : pendingCases.length === 0 ? (
                <div className="col-span-2 text-center text-gray-500 py-8 text-sm">
                  No pending cases at this time.
                </div>
              ) : (
                pendingCases.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all flex items-start justify-between bg-gray-50/50"
                  >
                    <div>
                      <h3 className="font-bold text-gray-900">
                        {c.patientId} - {c.disease}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        {c.state} • {c.date}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ml-3 shrink-0 ${
                        c.status === 'flagged'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
