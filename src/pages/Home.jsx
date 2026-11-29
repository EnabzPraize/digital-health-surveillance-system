import { Link } from "react-router-dom";

function Home() {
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
            <Link to="/about" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">About</Link>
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

      {/* ── HERO SECTION ── */}
      <section className="bg-green-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block"></span>
            Real-time health monitoring
          </span>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Digital Health Surveillance System{" "}
            <span className="text-green-600">for Nigeria</span>
          </h1>

          {/* Subtext */}
          <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            Monitor disease outbreaks, track patient trends, and receive instant alerts — all from one platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-md transition-colors w-full sm:w-auto text-center"
            >
              Get Started
            </Link>
            <Link
              to="/dashboard"
              className="bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-md transition-colors w-full sm:w-auto text-center"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-white border-y border-gray-100 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          <div className="p-4">
            <p className="text-3xl font-extrabold text-green-600">12,480</p>
            <p className="text-sm text-gray-500 mt-1">Cases Reported</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-extrabold text-green-600">36</p>
            <p className="text-sm text-gray-500 mt-1">States Monitored</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-extrabold text-green-600">4</p>
            <p className="text-sm text-gray-500 mt-1">Active Outbreaks</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-extrabold text-green-600">98%</p>
            <p className="text-sm text-gray-500 mt-1">Data Accuracy</p>
          </div>

        </div>
      </section>

      {/* ── ALERT BANNER ── */}
      <section className="bg-red-50 border border-red-200 mx-4 sm:mx-6 lg:mx-8 my-6 rounded-lg px-5 py-4 max-w-7xl xl:mx-auto">
        <div className="flex items-start gap-3">
          <span className="mt-1 w-2.5 h-2.5 rounded-full bg-red-500 flex-shrink-0 animate-pulse"></span>
          <p className="text-red-800 text-sm font-medium">
            <span className="font-bold">Active alert:</span> Cholera spike detected in Taraba State — 48 new cases in the last 24 hours.
          </p>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Key Features</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Data Collection */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6M7 8h10M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Data Collection</h3>
              <p className="text-sm text-gray-500">Structured digital forms for health workers to report cases quickly and accurately.</p>
            </div>

            {/* Trend Analytics */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Trend Analytics</h3>
              <p className="text-sm text-gray-500">Visualise disease patterns and patient trends over time with interactive charts.</p>
            </div>

            {/* Instant Alerts */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Instant Alerts</h3>
              <p className="text-sm text-gray-500">Real-time notifications sent to health authorities when outbreak thresholds are exceeded.</p>
            </div>

            {/* Geographic Tracking */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Geographic Tracking</h3>
              <p className="text-sm text-gray-500">Map-based visualisations showing outbreak locations across all 36 Nigerian states.</p>
            </div>

            {/* Reports */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Reports</h3>
              <p className="text-sm text-gray-500">Generate and export detailed surveillance reports for health planning and decision-making.</p>
            </div>

            {/* Role-based Access */}
            <div className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Role-based Access</h3>
              <p className="text-sm text-gray-500">Separate dashboards and permissions for Admins, Health Workers, and Public users.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ── MAP PREVIEW SECTION ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Outbreak Map</h2>

          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            {/* Map placeholder */}
            <div className="bg-green-50 h-72 flex flex-col items-center justify-center gap-4">
              <svg className="w-16 h-16 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <p className="text-gray-400 text-sm font-medium">Interactive map — renders in full system</p>
            </div>

            {/* Legend */}
            <div className="px-6 py-4 border-t border-gray-100 flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
                <span className="text-xs text-gray-600">High Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>
                <span className="text-xs text-gray-600">Moderate Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
                <span className="text-xs text-gray-600">Low Risk</span>
              </div>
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

export default Home;
