import React from 'react';
import { Phone, AlertCircle } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const CONTACTS = [
  {
    name: 'Emergency services',
    description: 'National emergency response number for urgent medical, fire, or security assistance',
    number: '112',
    href: 'tel:112',
  },
  {
    name: 'NCDC hotline',
    description: 'Nigeria Centre for Disease Control toll-free line for disease surveillance and outbreak reporting',
    number: '0800-970000-10',
    href: 'tel:080097000010',
  },
];

export default function EmergencyContacts() {
  const { currentUser } = useAuth();

  const getInitials = (email) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <DashboardLayout activePath="/emergency-contacts">
      <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 md:space-y-8">
        {/* Top Bar */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">Emergency contacts</h1>
            <p className="text-sm text-gray-500 mt-1">
              Direct phone numbers for urgent medical help and disease reporting
            </p>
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

        {/* Emergency Note */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-red-800 text-sm md:text-base font-medium">
            For life-threatening emergencies, call 112 immediately.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {CONTACTS.map((contact) => (
            <div
              key={contact.name}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 border border-green-200">
                  <Phone className="w-5 h-5 text-green-700" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{contact.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">{contact.description}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <a
                  href={contact.href}
                  className="inline-flex items-center justify-center w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-4 rounded-lg transition-colors tracking-wide"
                >
                  {contact.number}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
