import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Mail, Lock, AlertCircle, LogIn, ShieldAlert } from 'lucide-react';

const Login = () => {
  const { login, error, setError, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Determine redirection target (defaults to profile or home, but checks redirect state)
  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    // If user is already logged in, redirect them
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from, { replace: true });
      }
    }
    // Clean up previous login errors
    setError(null);
  }, [user, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide email and password');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      // Navigation is handled by the useEffect above triggered by `user` context state updates
    }
  };

  const handleFillDemo = (role) => {
    if (role === 'user') {
      setEmail('user@shopez.com');
      setPassword('user123');
    } else if (role === 'admin') {
      setEmail('admin@shopez.com');
      setPassword('admin123');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white border border-slate-100 rounded-3xl p-8 shadow-xl relative overflow-hidden">
        {/* Decorative background visual blob */}
        <div className="absolute -top-10 -right-10 h-32 w-32 bg-indigo-500/5 rounded-full blur-2xl" />

        <div className="text-center space-y-2">
          <span className="text-3xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            ShopEZ
          </span>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Sign In to Your Account</h2>
          <p className="text-xs text-slate-400 font-medium">Welcome back! Input your MERN credentials below.</p>
        </div>

        {/* Demo Credentials quick access box */}
        <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700">
            <ShieldAlert size={14} /> Academic Review Demo Credentials
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleFillDemo('user')}
              className="text-left bg-white border border-indigo-100/80 hover:border-indigo-200 p-2.5 rounded-xl transition-all"
            >
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Test User</div>
              <div className="text-xs font-bold text-slate-700 mt-1">user@shopez.com</div>
              <div className="text-[10px] font-medium text-slate-400">Pass: user123</div>
            </button>
            <button
              onClick={() => handleFillDemo('admin')}
              className="text-left bg-white border border-indigo-100/80 hover:border-indigo-200 p-2.5 rounded-xl transition-all"
            >
              <div className="text-[10px] font-black text-purple-400 uppercase tracking-widest leading-none">Test Admin</div>
              <div className="text-xs font-bold text-slate-700 mt-1">admin@shopez.com</div>
              <div className="text-[10px] font-medium text-slate-400">Pass: admin123</div>
            </button>
          </div>
        </div>

        {/* Error Notification Alert Banner */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs font-semibold">
            <AlertCircle className="shrink-0 text-rose-500" size={16} />
            <span>{error}</span>
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/80 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="password"
                  required
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/80 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-3.5 px-4 rounded-xl hover-glow transition-all focus:outline-none"
            >
              {loading ? (
                <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <LogIn size={18} /> Sign In
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs font-bold text-slate-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-indigo-600 hover:text-indigo-700 transition-colors">
              Sign Up Now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
