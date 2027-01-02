import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';

const ALERT_LOCATIONS = [
  'Nationwide',
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Abuja (FCT)'
];
const Alerts = () => {
  const { currentUser, userRole } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [resolvingId, setResolvingId] = useState(null);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filter, setFilter] = useState('All');

    // ── Create alert state ─────────────────────────────────────────────────────
  const [alertDisease, setAlertDisease] = useState('');
  const [alertLocation, setAlertLocation] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('High');
  const [alertCases, setAlertCases] = useState('');
  const [alertDescription, setAlertDescription] = useState('');
  const [alertLoading, setAlertLoading] = useState(false);
  const [alertSuccess, setAlertSuccess] = useState('');
  const [alertError, setAlertError] = useState('');

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setLoading(true);
        setError('');
        const snapshot = await getDocs(collection(db, 'alerts'));
        const fetched = snapshot.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
        setAlerts(fetched);
      } catch (err) {
        console.error('Error fetching alerts:', err);
        setError('Failed to load alerts. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  const handleMarkResolved = async (alertId) => {
    try {
      setResolvingId(alertId);
      await updateDoc(doc(db, 'alerts', alertId), { status: 'resolved' });
      setAlerts((prev) =>
        prev.map((a) => (a.id === alertId ? { ...a, status: 'resolved' } : a))
      );
    } catch (err) {
      console.error('Error resolving alert:', err);
      setError('Failed to update alert status. Please try again.');
    } finally {
      setResolvingId(null);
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
  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  const activeAlertsCount = alerts.filter(
    (a) => (a.status || '').toLowerCase() === 'active'
  ).length;

  const statesAffectedCount = new Set(
    alerts
      .filter((a) => (a.status || '').toLowerCase() === 'active')
      .map((a) => a.location)
      .filter(Boolean)
  ).size;

  const resolvedCount = alerts.filter(
    (a) => (a.status || '').toLowerCase() === 'resolved'
  ).length;

  // Filter functionality
  const filteredAlerts = alerts.filter((alert) => {
    const status = (alert.status || '').toLowerCase();
    const severity = (alert.severity || '').toLowerCase();
    if (filter === 'All') return true;
    if (filter === 'Active') return status === 'active';
    if (filter === 'Resolved') return status === 'resolved';
    if (filter === 'High Risk') return severity === 'high';
    if (filter === 'Moderate') return severity === 'moderate';
    if (filter === 'Low Risk') return severity === 'low';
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


          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          {/* 2. SUMMARY STATS ROW (3 cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Active alerts</span>
              <span className="text-3xl font-bold text-red-600 mt-2">
                {loading ? '...' : activeAlertsCount}
              </span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">States affected</span>
              <span className="text-3xl font-bold text-amber-600 mt-2">
                {loading ? '...' : statesAffectedCount}
              </span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Resolved this month</span>
              <span className="text-3xl font-bold text-green-600 mt-2">
                {loading ? '...' : resolvedCount}
              </span>
            </div>
          </div>

          {/* 3. CREATE ALERT CARD */}
          {userRole === 'admin' && (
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
          )}

          

          {/* 4. FILTER BAR */}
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

          {/* 5. ALERTS LIST */}
          <div className="space-y-4">
            {loading ? (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
                <p className="text-gray-500 font-medium">Loading alerts...</p>
              </div>
            ) : alerts.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
                <p className="text-gray-500 font-medium">No alerts yet</p>
              </div>
            ) : filteredAlerts.length > 0 ? (
              filteredAlerts.map((alertItem) => {
                const severityLower = (alertItem.severity || '').toLowerCase();
                const statusLower = (alertItem.status || '').toLowerCase();
                const isActive = statusLower === 'active';

                const borderClass = severityLower === 'high' 
                  ? 'border-l-4 border-red-500' 
                  : severityLower === 'moderate' 
                  ? 'border-l-4 border-amber-500' 
                  : 'border-l-4 border-green-500';

                const statusBadgeClass = isActive
                  ? 'bg-red-50 text-red-700 border-red-100'
                  : 'bg-green-50 text-green-700 border-green-100';

                const severityBadgeClass = severityLower === 'high'
                  ? 'bg-red-100 text-red-800'
                  : severityLower === 'moderate'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-green-100 text-green-800';

                const statusLabel = alertItem.status
                  ? alertItem.status.charAt(0).toUpperCase() + alertItem.status.slice(1)
                  : 'Active';

                return (
                  <div 
                    key={alertItem.id} 
                    className={`bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:shadow-md ${borderClass}`}
                  >
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-bold text-lg text-gray-900">{alertItem.disease}</h3>
                        <span className="text-gray-400 text-sm">•</span>
                        <span className="text-gray-600 text-sm font-medium">{alertItem.location}</span>
                        <span className="text-gray-300 text-sm">|</span>
                        <span className="text-gray-500 text-xs">{alertItem.date}</span>
                      </div>

                      <p className="text-gray-600 text-sm leading-relaxed">{alertItem.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusBadgeClass}`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isActive ? 'bg-red-500' : 'bg-green-500'}`}></span>
                          {statusLabel}
                        </span>

                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${severityBadgeClass}`}>
                          {alertItem.severity} Severity
                        </span>

                        <span className="text-gray-600 font-semibold bg-gray-100 px-2.5 py-0.5 rounded-md text-xs">
                          {typeof alertItem.cases === 'number' ? `${alertItem.cases} cases` : alertItem.cases}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 w-full md:w-auto flex flex-col sm:flex-row gap-2">
                      {userRole === 'admin' && isActive && (
                        <button
                          onClick={() => handleMarkResolved(alertItem.id)}
                          disabled={resolvingId === alertItem.id}
                          className="w-full md:w-auto px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer text-center disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {resolvingId === alertItem.id ? 'Updating...' : 'Mark resolved'}
                        </button>
                      )}
                      <button 
                        type="button"
                        onClick={() => setSelectedAlert(alertItem)}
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

          {/* 6. FOOTER NOTE */}
          <footer className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-400 text-center md:text-left">
              Alerts are updated from reported outbreak data. Contact NCDC on 0800-970000-10 for emergencies.
            </p>
          </footer>

        </div>

        {/* Alert Details Modal */}
        {selectedAlert && (
          <div
            className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
            onClick={() => setSelectedAlert(null)}
          >
            <div
              className="bg-white rounded-xl shadow-xl border border-gray-200 max-w-lg w-full p-6 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{selectedAlert.disease}</h2>
                  <p className="text-sm text-gray-500">{selectedAlert.location}</p>
                </div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    (selectedAlert.status || '').toLowerCase() === 'active'
                      ? 'bg-red-50 text-red-700 border-red-100'
                      : 'bg-green-50 text-green-700 border-green-100'
                  }`}
                >
                  {selectedAlert.status
                    ? selectedAlert.status.charAt(0).toUpperCase() + selectedAlert.status.slice(1)
                    : 'Active'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Disease</span>
                  <p className="text-gray-900 font-medium mt-0.5">{selectedAlert.disease || '-'}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Location</span>
                  <p className="text-gray-900 font-medium mt-0.5">{selectedAlert.location || '-'}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Severity</span>
                  <p className="text-gray-900 mt-0.5">{selectedAlert.severity || '-'}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Status</span>
                  <p className="text-gray-900 mt-0.5">{selectedAlert.status || '-'}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Cases</span>
                  <p className="text-gray-900 mt-0.5">
                    {typeof selectedAlert.cases === 'number'
                      ? `${selectedAlert.cases} cases`
                      : selectedAlert.cases || '-'}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Date</span>
                  <p className="text-gray-900 mt-0.5">{selectedAlert.date || '-'}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-xs font-medium text-gray-500 uppercase">Description</span>
                  <p className="text-gray-700 mt-0.5 leading-relaxed">
                    {selectedAlert.description || '-'}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedAlert(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
    </DashboardLayout>
  );
};

export default Alerts;
