import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function About() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── NAVBAR ── */}
      <Navbar />

      {/* ── PAGE HEADER ── */}
      <section className="bg-green-50 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            About <span className="text-green-600">HealthWatch Nigeria</span>
          </h1>
          <p className="text-gray-600 text-lg sm:text-xl">
            A portfolio demo system illustrating digital disease surveillance workflows with simulated data.
          </p>
        </div>
      </section>

      {/* ── MISSION SECTION ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left: Mission text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About this project</h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              HealthWatch Nigeria is a demonstration web application designed to model how health workers, administrators,
              and public users can collaborate around disease surveillance data.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              All cases, alerts, and statistics in this demo are simulated. The platform demonstrates role-based access
              control, case verification workflows, regional alert publishing, and interactive map visualization.
            </p>
          </div>

          {/* Right: Highlight cards */}
          <div className="flex flex-col gap-4">

            <div className="border border-gray-100 rounded-xl p-5 flex items-center gap-5 hover:shadow-sm transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-xl font-extrabold text-green-600">Role-based access</p>
                <p className="text-sm text-gray-500">Admin, health worker, and public views</p>
              </div>
            </div>

            <div className="border border-gray-100 rounded-xl p-5 flex items-center gap-5 hover:shadow-sm transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xl font-extrabold text-green-600">Verified case workflow</p>
                <p className="text-sm text-gray-500">Pending, verified, and flagged case review</p>
              </div>
            </div>

            <div className="border border-gray-100 rounded-xl p-5 flex items-center gap-5 hover:shadow-sm transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <p className="text-xl font-extrabold text-green-600">Interactive outbreak map</p>
                <p className="text-sm text-gray-500">State-level risk visualization from active alerts</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS SECTION ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How it works</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Step 1 */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                1
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Data Collection</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Health workers log simulated disease cases into the system.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                2
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Verification</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Administrators review submitted cases and mark entries as verified or flagged.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                3
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Alerts</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Admins publish regional alerts that update the surveillance map and alerts feed.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                4
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Reporting</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Filtered summary reports can be generated and exported as printable PDFs.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── WHO USES THIS SYSTEM ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Who uses this system</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

            {/* Admins */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Admins</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Manage users, verify or flag reported cases, publish alerts, and generate reports.
              </p>
            </div>

            {/* Health Workers */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Health Workers</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Log simulated patient cases, track their submission status, and view regional alerts.
              </p>
            </div>

            {/* Public Users */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Public Users</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                View general health prevention tips, emergency numbers, and active outbreak alerts.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-200 py-6 px-4 sm:px-6 lg:px-8">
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

export default About;
