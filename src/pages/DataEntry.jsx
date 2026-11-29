import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT (Federal Capital Territory)',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
  'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];

const DataEntry = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    patientId: '',
    age: '',
    gender: '',
    state: '',
    diseaseType: '',
    symptoms: '',
    diagnosis: '',
    severity: '',
    dateReported: new Date().toISOString().split('T')[0],
    facilityName: '',
    lga: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const navLinks = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'report', label: 'Report a case', icon: Plus },
    { id: 'my-cases', label: 'My reported cases', icon: List },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'upload', label: 'Upload lab results', icon: Upload },
    { id: 'profile', label: 'My profile', icon: User },
  ];

  const handleNavClick = (linkId) => {
    if (linkId === 'overview') {
      navigate('/health-worker-dashboard');
    } else if (linkId === 'report') {
      navigate('/data-entry');
    } else if (linkId === 'my-cases') {
      navigate('/my-cases');
    } else if (linkId === 'alerts') {
      navigate('/alerts');
    } else {
      navigate(`/${linkId}`);
    }
  };

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear field-specific validation error
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.patientId.trim()) newErrors.patientId = 'Patient ID is required';
    
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (Number(formData.age) < 0) {
      newErrors.age = 'Age cannot be negative';
    }
    
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.state) newErrors.state = 'State of residence is required';
    if (!formData.diseaseType) newErrors.diseaseType = 'Disease type is required';
    if (!formData.diagnosis) newErrors.diagnosis = 'Diagnosis is required';
    if (!formData.severity) newErrors.severity = 'Severity is required';
    if (!formData.dateReported) newErrors.dateReported = 'Date reported is required';
    if (!formData.facilityName.trim()) newErrors.facilityName = 'Hospital / Facility name is required';
    if (!formData.lga.trim()) newErrors.lga = 'LGA is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleClearForm = () => {
    setFormData({
      patientId: '',
      age: '',
      gender: '',
      state: '',
      diseaseType: '',
      symptoms: '',
      diagnosis: '',
      severity: '',
      dateReported: new Date().toISOString().split('T')[0],
      facilityName: '',
      lga: '',
      notes: '',
    });
    setErrors({});
  };

  const handleClearButtonClick = () => {
    handleClearForm();
    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!validate()) {
      // Scroll to the top of the form or container where messages are displayed
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'cases'), {
        patientId: formData.patientId.trim(),
        age: Number(formData.age),
        gender: formData.gender,
        state: formData.state,
        diseaseType: formData.diseaseType,
        symptoms: formData.symptoms.trim(),
        diagnosis: formData.diagnosis,
        severity: formData.severity,
        dateReported: formData.dateReported,
        facilityName: formData.facilityName.trim(),
        lga: formData.lga.trim(),
        notes: formData.notes.trim(),
        reportedBy: currentUser?.uid || '',
        reportedByEmail: currentUser?.email || '',
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      setSuccessMessage('Case reported successfully!');
      handleClearForm();
    } catch (error) {
      console.error('Error reporting case:', error);
      setErrorMessage(error.message || 'Failed to report case. Please try again.');
    } finally {
      setLoading(false);
    }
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
            const isActive = link.id === 'report';
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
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
              <h1 className="text-2xl font-bold text-gray-900">Report a new case</h1>
              <p className="text-gray-500 mt-1">Fill in the patient details below accurately</p>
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

          {/* 2. FORM CARD (centered, max width 700px) */}
          <div className="max-w-[700px] w-full mx-auto">
            
            {/* Feedback Messages */}
            {successMessage && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-3 shadow-sm animate-fadeIn">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="font-medium text-sm">{successMessage}</p>
              </div>
            )}

            {errorMessage && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-3 shadow-sm animate-fadeIn">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <p className="font-medium text-sm">{errorMessage}</p>
              </div>
            )}

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* SECTION 1 — Patient information */}
                <div className="space-y-6">
                  <div className="border-l-4 border-green-600 pl-3">
                    <h2 className="text-gray-700 font-semibold text-base uppercase tracking-wider">
                      SECTION 1 — Patient information
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Patient ID <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="patientId"
                        value={formData.patientId}
                        onChange={handleChange}
                        placeholder="e.g. PAT-1043"
                        className={`w-full px-4 py-2 border ${
                          errors.patientId ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all`}
                      />
                      {errors.patientId && <p className="text-red-500 text-xs mt-1">{errors.patientId}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Age <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Patient age"
                        className={`w-full px-4 py-2 border ${
                          errors.age ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all`}
                      />
                      {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Gender <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${
                          errors.gender ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all bg-white`}
                      >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        State of residence <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${
                          errors.state ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all bg-white`}
                      >
                        <option value="">Select state</option>
                        {NIGERIAN_STATES.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                      {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                    </div>
                  </div>
                </div>

                {/* SECTION 2 — Disease information */}
                <div className="space-y-6">
                  <div className="border-l-4 border-green-600 pl-3">
                    <h2 className="text-gray-700 font-semibold text-base uppercase tracking-wider">
                      SECTION 2 — Disease information
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Disease type <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="diseaseType"
                        value={formData.diseaseType}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${
                          errors.diseaseType ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all bg-white`}
                      >
                        <option value="">Select disease</option>
                        <option value="Cholera">Cholera</option>
                        <option value="Malaria">Malaria</option>
                        <option value="Typhoid">Typhoid</option>
                        <option value="COVID-19">COVID-19</option>
                        <option value="Tuberculosis">Tuberculosis</option>
                        <option value="Measles">Measles</option>
                        <option value="Meningitis">Meningitis</option>
                        <option value="Monkeypox">Monkeypox</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.diseaseType && <p className="text-red-500 text-xs mt-1">{errors.diseaseType}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date reported <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        name="dateReported"
                        value={formData.dateReported}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${
                          errors.dateReported ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all`}
                      />
                      {errors.dateReported && <p className="text-red-500 text-xs mt-1">{errors.dateReported}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Diagnosis <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="diagnosis"
                        value={formData.diagnosis}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${
                          errors.diagnosis ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all bg-white`}
                      >
                        <option value="">Select diagnosis</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Suspected">Suspected</option>
                        <option value="Probable">Probable</option>
                      </select>
                      {errors.diagnosis && <p className="text-red-500 text-xs mt-1">{errors.diagnosis}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Severity <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="severity"
                        value={formData.severity}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${
                          errors.severity ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all bg-white`}
                      >
                        <option value="">Select severity</option>
                        <option value="Mild">Mild</option>
                        <option value="Moderate">Moderate</option>
                        <option value="Severe">Severe</option>
                        <option value="Critical">Critical</option>
                      </select>
                      {errors.severity && <p className="text-red-500 text-xs mt-1">{errors.severity}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Symptoms
                      </label>
                      <textarea
                        name="symptoms"
                        value={formData.symptoms}
                        onChange={handleChange}
                        placeholder="Describe the symptoms observed..."
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-y"
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION 3 — Facility information */}
                <div className="space-y-6">
                  <div className="border-l-4 border-green-600 pl-3">
                    <h2 className="text-gray-700 font-semibold text-base uppercase tracking-wider">
                      SECTION 3 — Facility information
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Hospital / Facility name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="facilityName"
                        value={formData.facilityName}
                        onChange={handleChange}
                        placeholder="Name of your hospital or clinic"
                        className={`w-full px-4 py-2 border ${
                          errors.facilityName ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all`}
                      />
                      {errors.facilityName && <p className="text-red-500 text-xs mt-1">{errors.facilityName}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        LGA (Local Government Area) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="lga"
                        value={formData.lga}
                        onChange={handleChange}
                        placeholder="e.g. Surulere"
                        className={`w-full px-4 py-2 border ${
                          errors.lga ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                        } rounded-lg outline-none transition-all`}
                      />
                      {errors.lga && <p className="text-red-500 text-xs mt-1">{errors.lga}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Additional notes
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Any additional observations..."
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-y"
                      />
                    </div>
                  </div>
                </div>

                {/* FORM ACTIONS */}
                <div className="flex flex-col gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Saving case...</span>
                      </>
                    ) : (
                      'Submit report'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleClearButtonClick}
                    className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-lg border border-gray-300 transition-colors text-center focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    Clear form
                  </button>
                </div>

              </form>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default DataEntry;
