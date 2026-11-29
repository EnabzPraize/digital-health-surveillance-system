import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General enquiry');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg("Your message has been sent. We will respond within 24 hours.");
      setName('');
      setEmail('');
      setSubject('General enquiry');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* ── NAVBAR ── */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-600 inline-block"></span>
            <span className="text-gray-900 font-bold text-lg tracking-tight">
              HealthWatch <span className="text-green-600">Nigeria</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Home</Link>
            <Link to="/about" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">About</Link>
            <Link to="/surveillance" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Surveillance</Link>
            <Link to="/reports" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Reports</Link>
            <Link to="/contact" className="text-sm font-medium text-green-600 transition-colors border-b-2 border-green-600 py-5">Contact</Link>
          </div>
          <Link to="/login" className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors">
            Sign In
          </Link>
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex flex-col">
        {/* 1. PAGE HEADER */}
        <div className="bg-green-50 py-16 px-4 sm:px-6 lg:px-8 border-b border-green-100">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight sm:text-5xl">Contact us</h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Get in touch with the HealthWatch Nigeria team or report an emergency health situation.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
          {/* 2. TWO COLUMN LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* LEFT COLUMN — Contact form card */}
            <div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                
                {successMsg && (
                  <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                    {successMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">Full name</label>
                    <input 
                      id="name" 
                      type="text" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 outline-none transition-colors" 
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email address</label>
                    <input 
                      id="email" 
                      type="email" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 outline-none transition-colors" 
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="subject">Subject</label>
                    <select 
                      id="subject" 
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-white"
                    >
                      <option value="General enquiry">General enquiry</option>
                      <option value="Report a health emergency">Report a health emergency</option>
                      <option value="Technical support">Technical support</option>
                      <option value="Partnership / collaboration">Partnership / collaboration</option>
                      <option value="Media enquiry">Media enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="message">Message</label>
                    <textarea 
                      id="message" 
                      required 
                      rows="5"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 outline-none transition-colors resize-y" 
                      placeholder="Describe your enquiry or emergency..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : "Send message"}
                  </button>
                </form>
              </div>
            </div>

            {/* RIGHT COLUMN — Contact information */}
            <div className="space-y-8">
              
              {/* Card 1 — Office contacts */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Get in touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-2.5 rounded-lg shrink-0">
                      <Phone className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">NCDC Emergency Hotline</p>
                      <p className="text-gray-600 mt-1">0800-970000-10</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-2.5 rounded-lg shrink-0">
                      <Phone className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">HealthWatch Support</p>
                      <p className="text-gray-600 mt-1">+234 800 123 4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-2.5 rounded-lg shrink-0">
                      <Mail className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Email us</p>
                      <p className="text-green-600 font-medium hover:underline cursor-pointer mt-1">support@healthwatch.ng</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-2.5 rounded-lg shrink-0">
                      <MapPin className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Head office</p>
                      <p className="text-gray-600 mt-1 leading-relaxed">Federal Ministry of Health, Abuja, Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 — Emergency contacts */}
              <div className="bg-red-50 rounded-2xl shadow-sm border border-red-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                  <h3 className="text-xl font-bold text-red-900">Emergency numbers</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs">🔴</span>
                    <div>
                      <span className="text-sm font-bold text-red-900">Nigeria Emergency Services</span>
                      <span className="text-red-700 block mt-0.5">112</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs">🔴</span>
                    <div>
                      <span className="text-sm font-bold text-red-900">NCDC Disease Surveillance</span>
                      <span className="text-red-700 block mt-0.5">0800-970000-10</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs">🔴</span>
                    <div>
                      <span className="text-sm font-bold text-red-900">WHO Nigeria Office</span>
                      <span className="text-red-700 block mt-0.5">+234 9 461 4920</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-red-200">
                  <p className="text-sm font-medium text-red-800">
                    For life-threatening emergencies, call 112 immediately.
                  </p>
                </div>
              </div>

              {/* Card 3 — Office hours */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-gray-400" />
                  <h3 className="text-xl font-bold text-gray-900">Office hours</h3>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between items-center">
                    <span className="text-gray-500">Monday - Friday</span>
                    <span className="font-medium text-gray-900">8:00 AM - 5:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-500">Saturday</span>
                    <span className="font-medium text-gray-900">9:00 AM - 1:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-500">Sunday</span>
                    <span className="font-medium text-gray-900">Closed</span>
                  </li>
                  <li className="flex justify-between items-center pt-3 border-t border-gray-100 mt-3">
                    <span className="text-gray-500 font-medium">Emergency line</span>
                    <span className="font-bold text-green-600">24/7</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* 3. MAP PLACEHOLDER SECTION */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Find us</h2>
            <div className="bg-gray-200 rounded-2xl h-80 flex flex-col items-center justify-center relative overflow-hidden border border-gray-300">
              {/* Optional background pattern to look like a map */}
              <div className="absolute inset-0 opacity-[0.15] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiAvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIwLjUiIC8+Cjwvc3ZnPg==')]"></div>
              
              <div className="z-10 bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center max-w-sm mx-4">
                <MapPin className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-1">Federal Ministry of Health</p>
                <p className="text-sm text-gray-600 mb-5">Ahmadu Bello Way, Abuja, FCT, Nigeria</p>
                <a 
                  href="https://maps.google.com/?q=Federal+Ministry+of+Health+Abuja+Nigeria" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
                >
                  Get directions
                </a>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-200 py-6 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 HealthWatch Nigeria. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="#" className="hover:text-green-600 transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-green-600 transition-colors">Terms</Link>
            <Link to="/contact" className="hover:text-green-600 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
