import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Database,
  BarChart2,
  Bell,
  FileText,
  Map as MapIcon,
  Settings,
  LogOut,
  Search,
  Copy,
  RefreshCw,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from '../firebase';

const ALERT_LOCATIONS = [
  'Nationwide',
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Abuja (FCT)'
];

export default function AdminPanel() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // ── Tab state ──────────────────────────────────────────────────────────────
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabParam || 'users');

  // ── Users state ────────────────────────────────────────────────────────────
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState('');

  // ── Cases state ────────────────────────────────────────────────────────────
  const [cases, setCases] = useState([]);
  const [casesLoading, setCasesLoading] = useState(true);
  const [casesError, setCasesError] = useState('');

  // ── Action-button loading ──────────────────────────────────────────────────
  const [actionLoading, setActionLoading] = useState({}); // { [id]: true }
  const [selectedCase, setSelectedCase] = useState(null);

  // ── Filter states — Users ──────────────────────────────────────────────────
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('All roles');

  // ── Filter states — Cases ─────────────────────────────────────────────────
  const [caseSearch, setCaseSearch] = useState('');
  const [diseaseFilter, setDiseaseFilter] = useState('All diseases');
  const [statusFilter, setStatusFilter] = useState('All');

  // ── Invite-code state ──────────────────────────────────────────────────────
  const [inviteCode, setInviteCode] = useState(null);
  const [codeLoading, setCodeLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // ── Create alert state ─────────────────────────────────────────────────────
  const [alertDisease, setAlertDisease] = useState('');
  const [alertLocation, setAlertLocation] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('High');
  const [alertCases, setAlertCases] = useState('');
  const [alertDescription, setAlertDescription] = useState('');
  const [alertLoading, setAlertLoading] = useState(false);
  const [alertSuccess, setAlertSuccess] = useState('');
  const [alertError, setAlertError] = useState('');

  // ── Helpers ────────────────────────────────────────────────────────────────
  const getInitials = (email) => {
    if (!email) return 'A';
    return email.substring(0, 2).toUpperCase();
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  // ── Fetch: users ───────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setUsersLoading(true);
        setUsersError('');
        const snap = await getDocs(collection(db, 'users'));
        const fetched = snap.docs.map((d) => ({
          id: d.id,
          name: d.data().name || 'Unknown',
          email: d.data().email || '',
          role: d.data().role || 'public',
          status: d.data().status || 'active',
          createdAt: d.data().createdAt,
        }));
        setUsers(fetched);
      } catch (err) {
        console.error('Error fetching users:', err);
        setUsersError('Failed to load users. Please try again.');
      } finally {
        setUsersLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // ── Fetch: cases ───────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchCases = async () => {
      try {
        setCasesLoading(true);
        setCasesError('');
        const q = query(collection(db, 'cases'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const fetched = snap.docs.map((d) => ({
          id: d.id,
          patientId: d.data().patientId || d.id,
          age: d.data().age ?? '—',
          gender: d.data().gender || '—',
          disease: d.data().diseaseType || d.data().disease || 'Unknown',
          state: d.data().state || '—',
          date: d.data().dateReported || '',
          reporterName: d.data().reportedByEmail || d.data().reporterName || '—',
          reporterEmail: d.data().reportedByEmail || d.data().reporterEmail || '—',
          status: d.data().status || 'pending',
          symptoms: d.data().symptoms || '—',
          severity: d.data().severity || '—',
          diagnosis: d.data().diagnosis || '—',
          facilityName: d.data().facilityName || '—',
          lga: d.data().lga || '—',
          notes: d.data().notes || '',
        }));
        setCases(fetched);
      } catch (err) {
        console.error('Error fetching cases:', err);
        setCasesError('Failed to load cases. Please try again.');
      } finally {
        setCasesLoading(false);
      }
    };
    fetchCases();
  }, []);

  // ── Fetch: invite code ─────────────────────────────────────────────────────
  useEffect(() => {
    const fetchInviteCode = async () => {
      try {
        const docRef = doc(db, 'settings', 'invite_code');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setInviteCode(docSnap.data().code);
      } catch (error) {
        console.error('Error fetching invite code:', error);
      }
    };
    fetchInviteCode();
  }, []);

  // ── Actions: invite code ───────────────────────────────────────────────────
  const generateNewCode = async () => {
    try {
      setCodeLoading(true);
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      const part1 = Array.from({ length: 4 }, () =>
        chars[Math.floor(Math.random() * chars.length)]
      ).join('');
      const part2 = Array.from({ length: 4 }, () =>
        chars[Math.floor(Math.random() * chars.length)]
      ).join('');
      const newCode = `HW-${part1}-${part2}`;
      await setDoc(doc(db, 'settings', 'invite_code'), { code: newCode });
      setInviteCode(newCode);
    } catch (error) {
      console.error('Error generating code:', error);
    } finally {
      setCodeLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (inviteCode) {
      navigator.clipboard.writeText(inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // ── Actions: create alert ──────────────────────────────────────────────────
  const handleCreateAlert = async (e) => {
    e.preventDefault();
    setAlertSuccess('');
    setAlertError('');

    if (
      !alertDisease.trim() ||
      !alertLocation.trim() ||
      !alertSeverity ||
      !alertCases.toString().trim() ||
      !alertDescription.trim()
    ) {
      setAlertError('Please fill in all required fields.');
      return;
    }

    try {
      setAlertLoading(true);
      const formattedDate = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

      await addDoc(collection(db, 'alerts'), {
        disease: alertDisease.trim(),
        location: alertLocation.trim(),
        severity: alertSeverity,
        cases: alertCases.toString().trim(),
        description: alertDescription.trim(),
        status: 'active',
        date: formattedDate,
        createdBy: currentUser?.uid || '',
        createdAt: serverTimestamp(),
      });

      setAlertSuccess('Alert created and published successfully.');
      setAlertDisease('');
      setAlertLocation('');
      setAlertSeverity('High');
      setAlertCases('');
      setAlertDescription('');
    } catch (err) {
      console.error('Error creating alert:', err);
      setAlertError('Failed to create alert. Please try again.');
    } finally {
      setAlertLoading(false);
    }
  };

  // ── Actions: users ─────────────────────────────────────────────────────────
  const toggleUserStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
    setActionLoading((prev) => ({ ...prev, [userId]: true }));
    try {
      await updateDoc(doc(db, 'users', userId), { status: newStatus });
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u))
      );
    } catch (err) {
      console.error('Error updating user status:', err);
      alert('Failed to update user status. Please try again.');
    } finally {
      setActionLoading((prev) => ({ ...prev, [userId]: false }));
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This cannot be undone.'))
      return;
    setActionLoading((prev) => ({ ...prev, [userId]: true }));
    try {
      await deleteDoc(doc(db, 'users', userId));
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Failed to delete user. Please try again.');
    } finally {
      setActionLoading((prev) => ({ ...prev, [userId]: false }));
    }
  };

  // ── Actions: cases ─────────────────────────────────────────────────────────
  const updateCaseStatus = async (caseId, newStatus) => {
    setActionLoading((prev) => ({ ...prev, [caseId]: true }));
    try {
      await updateDoc(doc(db, 'cases', caseId), { status: newStatus });
      setCases((prev) =>
        prev.map((c) => (c.id === caseId ? { ...c, status: newStatus } : c))
      );
    } catch (err) {
      console.error('Error updating case status:', err);
      alert('Failed to update case status. Please try again.');
    } finally {
      setActionLoading((prev) => ({ ...prev, [caseId]: false }));
    }
  };

  // ── Filtered data ──────────────────────────────────────────────────────────
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole =
      userRoleFilter === 'All roles' ||
      user.role?.toLowerCase() === userRoleFilter.toLowerCase() ||
      user.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      (c.patientId || '').toLowerCase().includes(caseSearch.toLowerCase()) ||
      (c.disease || '').toLowerCase().includes(caseSearch.toLowerCase());
    const matchesDisease =
      diseaseFilter === 'All diseases' || c.disease === diseaseFilter;
    const matchesStatus =
      statusFilter === 'All' ||
      c.status?.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesDisease && matchesStatus;
  });

  const verificationCases = cases.filter(
    (c) => c.status === 'pending' || c.status === 'flagged'
  );

  // ── Render helpers ─────────────────────────────────────────────────────────
  const StatusBadge = ({ status }) => {
    const s = (status || 'pending').toLowerCase();
    const cls =
      s === 'verified'
        ? 'bg-green-100 text-green-800'
        : s === 'flagged'
        ? 'bg-red-100 text-red-800'
        : 'bg-amber-100 text-amber-800';
    return (
      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${cls}`}>
        {status}
      </span>
    );
  };

  const UserStatusBadge = ({ status }) => {
    const s = (status || 'active').toLowerCase();
    return (
      <span
        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
          s === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}
      >
        {s.charAt(0).toUpperCase() + s.slice(1)}
      </span>
    );
  };

  const formatRole = (role) => {
    if (!role) return 'Public';
    return role.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const RoleBadge = ({ role }) => {
    const r = (role || '').toLowerCase();
    const cls =
      r === 'admin'
        ? 'bg-amber-100 text-amber-800'
        : r === 'health_worker'
        ? 'bg-green-100 text-green-800'
        : 'bg-blue-100 text-blue-800';
    return (
      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${cls}`}>
        {formatRole(role)}
      </span>
    );
  };

  // ── Shared: loading spinner ────────────────────────────────────────────────
  const LoadingRows = ({ cols }) => (
    <tr>
      <td colSpan={cols} className="px-6 py-12 text-center">
        <div className="flex items-center justify-center gap-3 text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Loading…</span>
        </div>
      </td>
    </tr>
  );

  // ── Analytics helpers (derived from cases) ──────────────────────────────
  const analyticsDiseaseCount = () => {
    const map = {};
    cases.forEach((c) => { map[c.disease] = (map[c.disease] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  };

  const analyticsStateCount = () => {
    const map = {};
    cases.forEach((c) => { map[c.state] = (map[c.state] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  };

  const thisMonth = new Date().getMonth();
  const casesThisMonth = cases.filter((c) => {
    if (!c.date) return false;
    const d = new Date(c.date);
    return !isNaN(d) && d.getMonth() === thisMonth;
  }).length;

  const topDisease = analyticsDiseaseCount()[0]?.[0] || '—';
  const topState   = analyticsStateCount()[0]?.[0]  || '—';
  const hwCount    = users.filter((u) => u.role === 'health_worker').length;

  const diseaseCounts = analyticsDiseaseCount();
  const maxDiseaseCount = diseaseCounts[0]?.[1] || 1;

  // ── Sidebar item helper ────────────────────────────────────────────────────
  const SidebarBtn = ({ tab, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`w-full flex items-center space-x-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
        activeTab === tab
          ? 'bg-green-50 text-green-700'
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );

  const SidebarLink = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <button
        onClick={() => navigate(to)}
        className={`w-full flex items-center space-x-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
          isActive
            ? 'bg-green-50 text-green-700'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`}
      >
        <Icon className="w-5 h-5" />
        <span>{label}</span>
      </button>
    );
  };

  // ══════════════════════════════════════════════════════════════════════════
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* ── SIDEBAR ─────────────────────────────────────────────────────── */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full hidden md:flex">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            <span className="text-xl font-bold text-gray-900">HealthWatch</span>
          </div>
          <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 text-amber-800 text-xs font-semibold rounded-full">
            Admin
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <SidebarLink to="/admin-dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarBtn tab="users"     icon={Users}        label="Manage users" />
          <SidebarBtn tab="cases"     icon={Database}     label="All cases" />
          <SidebarBtn tab="analytics" icon={BarChart2}    label="Analytics" />
          <SidebarLink to="/alerts"        icon={Bell}         label="Alerts" />
          <SidebarLink to="/reports"       icon={FileText}     label="Reports" />
          <SidebarLink to="/surveillance"  icon={MapIcon}      label="Surveillance map" />
          <SidebarBtn tab="settings"  icon={Settings}     label="Settings" />
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center w-full space-x-3 px-3 py-2.5 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 hover:text-red-600 transition-colors cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* ── TABS HEADER ─────────────────────────────────────────────── */}
        <div className="bg-white border-b border-gray-200 px-6 pt-4">
          <div className="flex space-x-6 overflow-x-auto">
            {[
              { key: 'users',     label: 'Manage Users' },
              { key: 'cases',     label: 'All Cases' },
              { key: 'verify',    label: 'Verify Cases' },
              { key: 'analytics', label: 'Analytics' },
              { key: 'settings',  label: 'Settings' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`pb-4 px-1 text-sm font-medium transition-colors border-b-2 cursor-pointer whitespace-nowrap ${
                  activeTab === key
                    ? 'border-green-600 text-green-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8">

          {/* ══════════════════════════════════════════════════════════════
              TAB 1: MANAGE USERS
          ══════════════════════════════════════════════════════════════ */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              {/* Top bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Manage users</h1>
                  <p className="text-gray-500 mt-1">View and manage all registered users</p>
                </div>
                <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                  <span className="text-sm font-medium text-gray-700">
                    {currentUser?.email || 'admin@healthwatch.ng'}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm">
                    {getInitials(currentUser?.email || 'admin')}
                  </div>
                </div>
              </div>



              {/* Search + filter */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                    placeholder="Search by name or email…"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                  />
                </div>
                <div className="w-full sm:w-48">
                  <select
                    className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-lg"
                    value={userRoleFilter}
                    onChange={(e) => setUserRoleFilter(e.target.value)}
                  >
                    <option>All roles</option>
                    <option>Admin</option>
                    <option value="health_worker">Health Worker</option>
                    <option value="public">Public</option>
                  </select>
                </div>
              </div>

              {/* Users table */}
              <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {usersLoading ? (
                        <LoadingRows cols={4} />
                      ) : usersError ? (
                        <tr>
                          <td colSpan={4} className="px-6 py-10 text-center text-red-500">{usersError}</td>
                        </tr>
                      ) : filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                            {users.length === 0 ? 'No users found.' : 'No users match your search.'}
                          </td>
                        </tr>
                      ) : (
                        filteredUsers.map((user) => (
                          <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                                  {(user.name || '??').split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                  <div className="text-sm text-gray-500">{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <RoleBadge role={user.role} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <UserStatusBadge status={user.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                              {actionLoading[user.id] ? (
                                <Loader2 className="w-5 h-5 animate-spin text-gray-400 inline-block" />
                              ) : (
                                <>
                                  {(user.status || 'active').toLowerCase() === 'active' ? (
                                    <button
                                      onClick={() => toggleUserStatus(user.id, user.status)}
                                      className="text-red-600 hover:text-white border border-red-600 hover:bg-red-600 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                                    >
                                      Suspend
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => toggleUserStatus(user.id, user.status)}
                                      className="text-green-600 hover:text-white border border-green-600 hover:bg-green-600 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                                    >
                                      Activate
                                    </button>
                                  )}
                                  <button
                                    onClick={() => deleteUser(user.id)}
                                    className="text-white bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════════
              TAB 2: ALL CASES
          ══════════════════════════════════════════════════════════════ */}
          {activeTab === 'cases' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">All cases</h1>
                <p className="text-gray-500 mt-1">
                  {casesLoading ? 'Loading…' : `${cases.length} case${cases.length !== 1 ? 's' : ''} in the database`}
                </p>
              </div>

              {/* Search + filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                    placeholder="Search by patient ID or disease…"
                    value={caseSearch}
                    onChange={(e) => setCaseSearch(e.target.value)}
                  />
                </div>
                <div className="w-full sm:w-48">
                  <select
                    className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-lg"
                    value={diseaseFilter}
                    onChange={(e) => setDiseaseFilter(e.target.value)}
                  >
                    <option>All diseases</option>
                    <option>Cholera</option>
                    <option>Malaria</option>
                    <option>Typhoid</option>
                    <option>COVID-19</option>
                    <option>Tuberculosis</option>
                    <option>Measles</option>
                    <option>Meningitis</option>
                    <option>Monkeypox</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="w-full sm:w-40">
                  <select
                    className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-lg"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option>All</option>
                    <option value="pending">Pending</option>
                    <option value="verified">Verified</option>
                    <option value="flagged">Flagged</option>
                  </select>
                </div>
              </div>

              {/* Cases table */}
              <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Disease</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">State</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reported By</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {casesLoading ? (
                        <LoadingRows cols={7} />
                      ) : casesError ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-10 text-center text-red-500">{casesError}</td>
                        </tr>
                      ) : filteredCases.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-10 text-center text-gray-500">
                            {cases.length === 0 ? 'No cases found in the database.' : 'No cases match your filters.'}
                          </td>
                        </tr>
                      ) : (
                        filteredCases.map((c) => (
                          <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{c.patientId}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{c.disease}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{c.state}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{c.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{c.reporterEmail}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={c.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedCase(c)}
                                className="text-gray-600 hover:text-gray-900 border border-gray-300 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors text-sm cursor-pointer"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════════
              TAB 3: VERIFY CASES
          ══════════════════════════════════════════════════════════════ */}
          {activeTab === 'verify' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Verify cases</h1>
                <p className="text-gray-500 mt-1">Review and verify cases submitted by health workers</p>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                <p className="text-blue-800 text-sm font-medium leading-relaxed">
                  Cases submitted by health workers that require admin verification before appearing
                  in public reports. Please review carefully.
                </p>
              </div>

              {casesLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-green-600" />
                </div>
              ) : casesError ? (
                <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-red-600">
                  {casesError}
                </div>
              ) : verificationCases.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-10 text-center">
                  <p className="text-gray-500">No pending cases to verify at this time.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {verificationCases.map((c) => (
                    <div
                      key={c.id}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                    >
                      <div className="p-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          {/* Left: case details */}
                          <div className="space-y-3 flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                              <h3 className="text-lg font-bold text-gray-900">{c.patientId}</h3>
                              <span className="text-gray-400">•</span>
                              <span className="font-semibold text-gray-700">{c.disease}</span>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-600">{c.state}</span>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-500 text-sm">{c.date}</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 rounded-lg p-4">
                              <div>
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Reported By</p>
                                <p className="text-sm font-medium text-gray-900">{c.reporterName}</p>
                                <p className="text-sm text-gray-500">{c.reporterEmail}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Symptoms</p>
                                <p className="text-sm text-gray-700">{c.symptoms}</p>
                              </div>
                              {c.facilityName && c.facilityName !== '—' && (
                                <div>
                                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Facility</p>
                                  <p className="text-sm text-gray-700">{c.facilityName}{c.lga !== '—' ? ` · ${c.lga}` : ''}</p>
                                </div>
                              )}
                              {c.severity && c.severity !== '—' && (
                                <div>
                                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Severity</p>
                                  <p className="text-sm text-gray-700">{c.severity}</p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Right: status + action buttons */}
                          <div className="flex flex-col items-start sm:items-end gap-3 sm:w-48">
                            <span
                              className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                                c.status === 'flagged'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {c.status}
                            </span>

                            <div className="flex w-full sm:flex-col gap-2 mt-2">
                              {actionLoading[c.id] ? (
                                <div className="flex items-center justify-center py-2">
                                  <Loader2 className="w-5 h-5 animate-spin text-green-600" />
                                </div>
                              ) : (
                                <>
                                  <button
                                    onClick={() => updateCaseStatus(c.id, 'verified')}
                                    className="flex-1 sm:flex-none justify-center items-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors cursor-pointer"
                                  >
                                    Verify
                                  </button>
                                  {c.status === 'flagged' ? (
                                    <button
                                      onClick={() => updateCaseStatus(c.id, 'pending')}
                                      className="flex-1 sm:flex-none justify-center items-center py-2 px-4 border border-red-300 rounded-lg shadow-sm text-sm font-medium text-red-700 bg-white hover:bg-red-50 focus:outline-none transition-colors cursor-pointer"
                                    >
                                      Unflag
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => updateCaseStatus(c.id, 'flagged')}
                                      className="flex-1 sm:flex-none justify-center items-center py-2 px-4 border border-red-300 rounded-lg shadow-sm text-sm font-medium text-red-700 bg-white hover:bg-red-50 focus:outline-none transition-colors cursor-pointer"
                                    >
                                      Flag
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════════
              TAB 4: ANALYTICS
          ══════════════════════════════════════════════════════════════ */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 max-w-5xl">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
                <p className="text-gray-500 mt-1">Overview of disease surveillance data</p>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Cases this month', value: casesThisMonth, color: 'text-green-600' },
                  { label: 'Most reported disease', value: topDisease, color: 'text-amber-600', small: true },
                  { label: 'Most affected state', value: topState, color: 'text-blue-600', small: true },
                  { label: 'Health workers', value: hwCount, color: 'text-emerald-600' },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                    <p className="text-sm text-gray-500 font-medium">{s.label}</p>
                    <p className={`mt-2 font-bold ${s.small ? 'text-xl' : 'text-3xl'} ${s.color}`}>
                      {casesLoading || usersLoading ? '…' : (s.value ?? '—')}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bar chart — cases by disease */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Cases by disease</h2>
                {casesLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="w-8 h-8 animate-spin text-green-600" /></div>
                ) : diseaseCounts.length === 0 ? (
                  <p className="text-center text-gray-500 py-8 text-sm">No cases data available.</p>
                ) : (
                  <div className="space-y-3">
                    {diseaseCounts.slice(0, 8).map(([disease, count]) => (
                      <div key={disease} className="flex items-center gap-4">
                        <span className="w-28 text-sm text-gray-600 shrink-0 truncate">{disease}</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
                          <div
                            className="bg-green-600 h-4 rounded-full transition-all duration-500"
                            style={{ width: `${Math.round((count / maxDiseaseCount) * 100)}%` }}
                          />
                        </div>
                        <span className="w-8 text-sm font-semibold text-gray-700 text-right shrink-0">{count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════════
              TAB 5: SETTINGS
          ══════════════════════════════════════════════════════════════ */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">System settings</h1>
                <p className="text-gray-500 mt-1">Manage system configuration and invite codes</p>
              </div>

              {/* Invite code card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Health Worker Invite Code</h2>
                    <p className="text-sm text-gray-500 mt-1 max-w-xl">
                      Share this code with health workers so they can register. Regenerate it anytime to invalidate the old code.
                    </p>
                  </div>
                  <button
                    onClick={generateNewCode}
                    disabled={codeLoading}
                    className="shrink-0 flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-70 cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 ${codeLoading ? 'animate-spin' : ''}`} />
                    <span>{codeLoading ? 'Generating…' : 'Generate new code'}</span>
                  </button>
                </div>
                <div className="mt-4 bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div className="font-mono text-xl tracking-wider font-bold text-gray-800">
                    {inviteCode || 'No code generated yet'}
                  </div>
                  {inviteCode && (
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors p-2 hover:bg-green-50 rounded-md cursor-pointer"
                    >
                      {copied ? (
                        <span className="text-green-600">Copied!</span>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Create alert card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900">Create alert</h2>
                <p className="text-sm text-gray-500 mt-1 mb-4">
                  Publish a new public health outbreak alert to the Alerts page.
                </p>

                {alertSuccess && (
                  <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                    {alertSuccess}
                  </div>
                )}

                {alertError && (
                  <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {alertError}
                  </div>
                )}

                <form onSubmit={handleCreateAlert} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="alert-disease">
                        Disease
                      </label>
                      <input
                        id="alert-disease"
                        type="text"
                        required
                        value={alertDisease}
                        onChange={(e) => setAlertDisease(e.target.value)}
                        placeholder="e.g. Cholera"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="alert-location">
                        Location
                      </label>
                      <select
                        id="alert-location"
                        required
                        value={alertLocation}
                        onChange={(e) => setAlertLocation(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
                      >
                        <option value="">Select location</option>
                        {ALERT_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="alert-severity">
                        Severity
                      </label>
                      <select
                        id="alert-severity"
                        required
                        value={alertSeverity}
                        onChange={(e) => setAlertSeverity(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
                      >
                        <option value="High">High</option>
                        <option value="Moderate">Moderate</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="alert-cases">
                        Number of cases
                      </label>
                      <input
                        id="alert-cases"
                        type="number"
                        min="1"
                        required
                        value={alertCases}
                        onChange={(e) => setAlertCases(e.target.value)}
                        placeholder="e.g. 48"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="alert-description">
                      Description
                    </label>
                    <textarea
                      id="alert-description"
                      rows="3"
                      required
                      value={alertDescription}
                      onChange={(e) => setAlertDescription(e.target.value)}
                      placeholder="Describe the outbreak and recommended precautions..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={alertLoading}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                  >
                    {alertLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{alertLoading ? 'Creating alert…' : 'Create alert'}</span>
                  </button>
                </form>
              </div>

              {/* System info card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">System information</h2>
                <ul className="space-y-3 text-sm">
                  {[
                    { label: 'System name', value: 'HealthWatch Nigeria' },
                    { label: 'Version', value: '1.0.0' },
                    { label: 'Database', value: 'Firebase Firestore' },
                    { label: 'Last updated', value: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) },
                  ].map(({ label, value }) => (
                    <li key={label} className="flex justify-between items-center border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                      <span className="text-gray-500 font-medium">{label}</span>
                      <span className="text-gray-900 font-semibold">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* About card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3">About</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  HealthWatch Nigeria is a digital disease surveillance platform designed to monitor, track,
                  and respond to public health threats across all 36 states of Nigeria. Built in partnership
                  with the Nigeria Centre for Disease Control (NCDC) and the Federal Ministry of Health,
                  the system enables real-time reporting by registered health workers and supports data-driven
                  decision making at every level of the health system.
                </p>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Read-only Case Details Modal */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="bg-white rounded-xl shadow-xl border border-gray-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Case details</h2>
                <p className="text-sm text-gray-500">{selectedCase.patientId}</p>
              </div>
              <StatusBadge status={selectedCase.status} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Patient ID</span>
                <p className="text-gray-900 font-medium mt-0.5">{selectedCase.patientId}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Age</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.age}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Gender</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.gender}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">State</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.state}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">LGA</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.lga}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Disease</span>
                <p className="text-gray-900 font-medium mt-0.5">{selectedCase.disease}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Diagnosis</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.diagnosis}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Severity</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.severity}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Facility</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.facilityName}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Date</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.date || '—'}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Reported by</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.reporterEmail}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Status</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.status}</p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs font-medium text-gray-500 uppercase">Symptoms</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.symptoms}</p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs font-medium text-gray-500 uppercase">Notes</span>
                <p className="text-gray-900 mt-0.5">{selectedCase.notes || '—'}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-sm font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
