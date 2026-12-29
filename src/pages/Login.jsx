import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff } from 'lucide-react';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard");
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    setEmail('');
    setPassword('');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);
      await login(email, password);
      setEmail('');
      setPassword('');
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail) => {
    const demoPassword = import.meta.env.VITE_DEMO_PASSWORD;
    if (!demoPassword) {
      setError("Demo password is not configured.");
      return;
    }

    try {
      setError("");
      setLoading(true);
      await login(demoEmail, demoPassword);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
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
            <Link to="/contact" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Contact</Link>
          </div>
          <Link to="/register" className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors">
            Create account
          </Link>
        </div>
      </nav>

      {/* ── LOGIN FORM ── */}
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Welcome back</h2>
            <p className="text-sm text-gray-500 mt-2">Sign in to your account to continue</p>
          </div>

          {error && <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">{error}</div>}

          <form className="space-y-6" onSubmit={handleSubmit} autoComplete="off">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email Address</label>
              <input 
                id="email" 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="off"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 outline-none transition-colors" 
                placeholder="you@example.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700" htmlFor="password">Password</label>
                <Link to="#" className="text-xs font-medium text-green-600 hover:text-green-500">Forgot password?</Link>
              </div>
              <div className="relative">
                <input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 outline-none transition-colors pr-10" 
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center mb-3">
              Try a demo
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => handleDemoLogin("demo-admin@healthwatch.app")}
                className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-50 hover:bg-green-50 hover:text-green-700 border border-gray-200 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Admin
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => handleDemoLogin("demo-worker@healthwatch.app")}
                className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-50 hover:bg-green-50 hover:text-green-700 border border-gray-200 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Health worker
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => handleDemoLogin("demo-public@healthwatch.app")}
                className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-50 hover:bg-green-50 hover:text-green-700 border border-gray-200 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Public
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-green-600 hover:text-green-500">
              Register here
            </Link>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-200 py-6 px-4 sm:px-6 lg:px-8 mt-auto">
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

export default Login;
