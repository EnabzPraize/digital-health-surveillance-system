import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── NAVBAR ── */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-600 inline-block"></span>
            <span className="text-gray-900 font-bold text-lg tracking-tight">
              HealthWatch <span className="text-green-600">Nigeria</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Home</Link>
            <Link to="/about" className="text-sm font-medium text-green-600">About</Link>
            <Link to="/surveillance" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Surveillance</Link>
            <Link to="/reports" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Reports</Link>
            <Link to="/contact" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Contact</Link>
          </div>

          {/* Login button */}
          <Link
            to="/login"
            className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* ── PAGE HEADER ── */}
      <section className="bg-green-50 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            About <span className="text-green-600">HealthWatch Nigeria</span>
          </h1>
          <p className="text-gray-600 text-lg sm:text-xl">
            A digital platform built to protect public health through real-time disease surveillance and data-driven decisions.
          </p>
        </div>
      </section>

      {/* ── MISSION SECTION ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left: Mission text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              HealthWatch Nigeria was built to give health authorities, hospitals, and the public a powerful tool to detect,
              monitor, and respond to disease outbreaks across Nigeria — faster than ever before.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              By collecting real-time data from hospitals and health workers in all 36 states, we make it possible to spot
              trends early, issue alerts, and take action before outbreaks become crises.
            </p>
          </div>

          {/* Right: Stat cards */}
          <div className="flex flex-col gap-4">

            <div className="border border-gray-100 rounded-xl p-5 flex items-center gap-5 hover:shadow-sm transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-green-600">36 States</p>
                <p className="text-sm text-gray-500">Full national coverage</p>
              </div>
            </div>

            <div className="border border-gray-100 rounded-xl p-5 flex items-center gap-5 hover:shadow-sm transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-green-600">24/7</p>
                <p className="text-sm text-gray-500">Real-time monitoring</p>
              </div>
            </div>

            <div className="border border-gray-100 rounded-xl p-5 flex items-center gap-5 hover:shadow-sm transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-green-600">3 User Roles</p>
                <p className="text-sm text-gray-500">Admin, health worker, public</p>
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
                Hospitals and health workers log disease cases and patient data into the system.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                2
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Analysis</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                The system analyzes trends and detects unusual spikes in reported cases.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                3
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Alerts</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Health authorities are notified instantly when an outbreak is detected.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                4
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Response</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Reports are generated and shared to coordinate a fast public health response.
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
                Manage users, oversee all data, configure alerts, and generate national reports.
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
                Log patient cases, upload lab results, and report disease outbreaks from their facility.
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
                View general health advisories, disease prevention tips, and active outbreak alerts.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-200 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2025 HealthWatch Nigeria. All rights reserved.</p>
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

export default About;
