import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Mail, Lock, Eye, EyeOff, ArrowRight, User, Chrome, Check, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signup, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!agreeTerms) {
      setError('Please agree to the terms and conditions.');
      return;
    }

    setLoading(true);
    try {
      await signup(fullName, email, password);
      navigate('/');
    } catch (err) {
      const message = err.message || '';
      if (message.includes('already exists') || message.includes('email')) {
        setError('An account with this email already exists.');
      } else if (message.includes('valid email')) {
        setError('Please enter a valid email address.');
      } else {
        setError(message || 'Failed to create account. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError('');
    setLoading(true);
    try {
      await googleLogin();
      navigate('/');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError('Google sign-up failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const passwordChecks = [
    { label: 'At least 8 characters', valid: password.length >= 8 },
    { label: 'One uppercase letter', valid: /[A-Z]/.test(password) },
    { label: 'One number', valid: /\d/.test(password) },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left - Image Panel (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507812984078-917a274065be?w=1920&q=80"
          alt="Travel destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-blue-800/75 to-blue-950/90" />
        <div className="absolute inset-0 flex flex-col justify-between p-10 xl:p-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 w-fit">
            <div className="w-10 h-10 bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center">
              <Plane size={20} className="text-white -rotate-45" />
            </div>
            <span className="text-xl font-extrabold text-white">SkyVoyage</span>
          </Link>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl font-extrabold text-white leading-tight mb-4">
              Start your
              <br />
              <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Journey today!
              </span>
            </h2>
            <p className="text-blue-200/80 text-base max-w-md leading-relaxed">
              Create your free account and unlock exclusive flight deals, price alerts, and personalized trip recommendations.
            </p>

            {/* Benefits */}
            <div className="space-y-3 mt-8">
              {[
                'Access to exclusive member-only deals',
                'Save & manage your favorite trips',
                'Price drop alerts on watched flights',
                'Priority 24/7 customer support',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-amber-400/20 rounded-lg flex items-center justify-center shrink-0">
                    <Check size={13} className="text-amber-400" />
                  </div>
                  <p className="text-sm text-blue-100/80">{benefit}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="flex -space-x-2">
              {['SJ', 'MC', 'ER', 'AK'].map((initials, i) => (
                <div
                  key={initials}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-blue-900 flex items-center justify-center text-white text-[10px] font-bold"
                  style={{ zIndex: 4 - i }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <p className="text-sm text-blue-200/70">
              Join <span className="text-white font-semibold">2M+</span> happy travelers
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 px-4 sm:px-6 py-10 sm:py-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Plane size={20} className="text-white -rotate-45" />
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent">
              SkyVoyage
            </span>
          </Link>

          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Create your account
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium"
            >
              {error}
            </motion.div>
          )}

          {/* Social Signup */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              onClick={handleGoogleSignup}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Chrome size={18} className="text-blue-500" />
              Google
            </button>
            <button
              type="button"
              disabled={true}
              title="Apple Sign-In coming soon"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-50 transition-all cursor-not-allowed opacity-60"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06-.01-.18-.04-.56-.04-.95 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.18.06.56.06.95 0 .01.003.03.003.06zm4.565 17.71c-.34.68-.7 1.31-1.1 1.91-.56.82-1.35 1.84-2.33 1.84-.87 0-1.16-.57-2.42-.57-1.26 0-1.58.55-2.4.58-.97.03-1.71-1-2.28-1.82-1.18-1.7-2.07-4.06-2.07-6.41 0-3.77 2.47-5.77 4.88-5.77 1.3 0 2.38.84 3.18.84.75 0 1.92-.89 3.39-.76.58.02 2.2.23 3.24 1.75-.08.05-1.93 1.11-1.93 3.33 0 2.66 2.36 3.57 2.43 3.59-.02.06-.38 1.28-1.25 2.54z"/>
              </svg>
              Apple
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">or continue with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  required
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  required
                  disabled={loading}
                  className="w-full pl-11 pr-12 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer bg-transparent border-none p-0 transition-colors"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {/* Password Strength */}
              {password.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {passwordChecks.map((check) => (
                    <div key={check.label} className="flex items-center gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${check.valid ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                      <span className={`text-[10px] ${check.valid ? 'text-emerald-600' : 'text-gray-400'}`}>{check.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  disabled={loading}
                  className={`w-full pl-11 pr-4 py-3 bg-white border rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:ring-2 transition-all disabled:opacity-50 ${
                    confirmPassword.length > 0 && confirmPassword !== password
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10'
                      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/10'
                  }`}
                />
              </div>
              {confirmPassword.length > 0 && confirmPassword !== password && (
                <p className="text-[11px] text-red-500 mt-1">Passwords do not match</p>
              )}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                disabled={loading}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 accent-blue-600 cursor-pointer mt-0.5 shrink-0"
              />
              <span className="text-xs text-gray-500 leading-relaxed">
                I agree to the{' '}
                <button type="button" className="text-blue-600 hover:underline font-medium cursor-pointer bg-transparent border-none">Terms of Service</button>
                {' '}and{' '}
                <button type="button" className="text-blue-600 hover:underline font-medium cursor-pointer bg-transparent border-none">Privacy Policy</button>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={!agreeTerms || loading}
              className={`w-full flex items-center justify-center gap-2.5 px-6 py-3.5 font-semibold text-sm rounded-xl shadow-lg transition-all duration-300 cursor-pointer border-none active:scale-[0.97] mt-5 ${
                agreeTerms && !loading
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-blue-500/25 hover:shadow-blue-500/40'
                  : 'bg-gray-200 text-gray-400 shadow-none cursor-not-allowed'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default Signup;
