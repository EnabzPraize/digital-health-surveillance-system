import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Upload } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';

const UploadLabResults = () => {
  const { currentUser } = useAuth();

  const [patientId, setPatientId] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [success, setSuccess] = useState('');

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!patientId.trim() || !selectedFile) {
      alert('Please provide a patient ID and select a file.');
      return;
    }
    // Simulation
    setSuccess(`File "${selectedFile.name}" selected for Patient ID "${patientId}" successfully simulated!`);
    setPatientId('');
    setSelectedFile(null);
    e.target.reset();
  };

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <DashboardLayout activePath="/upload">
      <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Upload lab results</h1>
              <p className="text-gray-500 mt-1">Upload files and documents to patient records</p>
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

          {/* Form Content */}
          <div className="max-w-[600px] w-full mx-auto">
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-3 shadow-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="font-medium text-sm">{success}</p>
              </div>
            )}

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Upload Lab Results</h2>
              
              <form onSubmit={handleUploadSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Patient ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    placeholder="e.g. PAT-1043"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select File <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-gray-300 hover:border-green-500 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 transition-colors cursor-pointer relative">
                    <input
                      type="file"
                      accept=".pdf,image/png,image/jpeg,image/jpg"
                      onChange={(e) => setSelectedFile(e.target.files[0] || null)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      required
                    />
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700 text-center">
                      {selectedFile ? selectedFile.name : 'Click to select or drag and drop a file'}
                    </span>
                    <span className="text-xs text-gray-500 mt-1">
                      {selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB` : ''}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Accepted formats: PDF, JPG, PNG. Max size: 5MB.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 cursor-pointer"
                >
                  <Upload size={18} />
                  <span>Upload</span>
                </button>
              </form>
            </div>
          </div>

        </div>
    </DashboardLayout>
  );
};

export default UploadLabResults;
