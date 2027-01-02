import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, AlertCircle, User, ExternalLink } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import Navbar from '../components/Navbar';

const GITHUB_URL = 'https://github.com/EnabzPraize';
const LINKEDIN_URL = 'https://www.linkedin.com/in/praise-enaburekhan-42a525301/';
const EMAIL = 'enaburekhanpraise@gmail.com';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General enquiry');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await addDoc(collection(db, 'contacts'), {
        name,
        email,
        subject,
        message,
        createdAt: serverTimestamp(),
      });
      setSuccessMsg("Your message has been sent. We will respond within 24 hours.");
      setName('');
      setEmail('');
      setSubject('General enquiry');
      setMessage('');
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setErrorMsg('Failed to send your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* ── NAVBAR ── */}
      <Navbar />

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex flex-col">
        {/* 1. PAGE HEADER */}
        <div className="bg-green-50 py-16 px-4 sm:px-6 lg:px-8 border-b border-green-100">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight sm:text-5xl">Contact us</h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Send feedback about this portfolio demo or reach out to the developer.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
          {/* 2. TWO COLUMN LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* LEFT COLUMN - Contact form card */}
            <div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                
                {successMsg && (
                  <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                    {successMsg}
                  </div>
                )}

                {errorMsg && (
                  <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {errorMsg}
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
                      <option value="Technical support">Technical support</option>
                      <option value="Partnership / collaboration">Partnership / collaboration</option>
                      <option value="Feedback">Feedback</option>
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
                      placeholder="Write your message..."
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

            {/* RIGHT COLUMN - Developer & Emergency info */}
            <div className="space-y-8">
              
              {/* Card 1 - About the developer */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-green-100 p-2.5 rounded-lg shrink-0">
                    <User className="w-5 h-5 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">About the developer</h3>
                </div>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  HealthWatch Nigeria is a portfolio project built with React, Tailwind CSS, and Firebase. Connect with the developer below:
                </p>
                <div className="space-y-4">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50/40 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-900">GitHub</span>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </a>

                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50/40 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-900">LinkedIn</span>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </a>

                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center justify-between p-3.5 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50/40 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-900">Email</span>
                    <Mail className="w-4 h-4 text-gray-400" />
                  </a>
                </div>
              </div>

              {/* Card 2 - Emergency contacts */}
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
                      <a href="tel:112" className="text-red-700 font-semibold hover:underline block mt-0.5">112</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs">🔴</span>
                    <div>
                      <span className="text-sm font-bold text-red-900">NCDC Disease Surveillance</span>
                      <a href="tel:080097000010" className="text-red-700 font-semibold hover:underline block mt-0.5">0800-970000-10</a>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-red-200">
                  <p className="text-sm font-medium text-red-800">
                    For life-threatening emergencies, call 112 immediately.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-200 py-6 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 HealthWatch Nigeria. Portfolio demo with simulated data only.</p>
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-green-600 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-green-600 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
