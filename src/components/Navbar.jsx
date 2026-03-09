import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Hotel, Car, Tag, Headphones, Menu, X, UserCircle, LogOut, Sun, Moon, Mic, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import VoiceSearch from './VoiceSearch';

function Navbar({ onOpenProfile }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showVoiceSearch, setShowVoiceSearch] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Flights', path: '/', icon: <Plane size={17} /> },
    { name: 'Hotels', path: '/hotels', icon: <Hotel size={17} /> },
    { name: 'Car Rentals', path: '/car-rentals', icon: <Car size={17} /> },
    { name: 'Deals', path: '/deals', icon: <Tag size={17} /> },
    { name: 'Travel Deals', path: '/travel-deals', icon: <Tag size={17} /> },
    { name: 'Airports', path: '/airports', icon: <Globe size={17} /> },
    { name: 'Support', path: '/support', icon: <Headphones size={17} /> },
  ];

  const isHome = location.pathname === '/';
  const navBg = scrolled || !isHome
    ? 'bg-white/98 dark:bg-gray-900/98 shadow-lg shadow-black/5 border-b border-gray-100 dark:border-gray-800'
    : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-gray-700 dark:text-gray-200' : 'text-white/90';
  const logoColor = scrolled || !isHome
    ? 'bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-300'
    : 'text-white';
  const activeColor = scrolled || !isHome ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-white/15 text-white';
  const hoverColor = scrolled || !isHome ? 'hover:bg-gray-50 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white' : 'hover:bg-white/10 hover:text-white';

  const userInitials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || '?';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-blue-800 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Plane size={20} className="text-white -rotate-45" />
            </div>
            <span className={`text-lg sm:text-xl font-extrabold tracking-tight ${logoColor}`}>
              SkyVoyage
            </span>
          </Link>

          {/* Desktop Nav - Center section with all items */}
          <div className="hidden lg:flex flex-1 items-center justify-center gap-1 mx-4">
            {/* Menu Items */}
            <div className="flex items-center gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-semibold tracking-wide transition-all duration-200 whitespace-nowrap ${
                    location.pathname === link.path
                      ? activeColor
                      : `${textColor} ${hoverColor}`
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-1.5 flex-shrink-0">
            {/* Voice Search */}
            <button
              onClick={() => setShowVoiceSearch(true)}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                scrolled || !isHome
                  ? 'hover:bg-gray-100 text-gray-600'
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Voice search"
            >
              <Mic size={18} />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-7 rounded-full transition-all duration-300 cursor-pointer border-none flex items-center ${
                theme === 'dark'
                  ? 'bg-indigo-600 shadow-lg shadow-indigo-500/25'
                  : 'bg-gray-200 shadow-inner'
              }`}
              aria-label="Toggle theme"
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className={`w-5 h-5 rounded-full flex items-center justify-center shadow-md ${
                  theme === 'dark'
                    ? 'ml-[28px] bg-indigo-900'
                    : 'ml-[2px] bg-white'
                }`}
              >
                {theme === 'dark' ? <Moon size={10} className="text-amber-300" /> : <Sun size={10} className="text-amber-500" />}
              </motion.div>
            </button>

            {/* User Section */}
            <div className="flex items-center gap-1.5 ml-1">
              {user ? (
                <>
                  <div className="flex items-center gap-2">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Avatar"
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover border-2 border-blue-200"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {userInitials}
                      </div>
                    )}
                    <span className={`text-sm font-semibold ${scrolled || !isHome ? 'text-gray-700 dark:text-gray-200' : 'text-white'}`}>
                      {user.displayName || user.email}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className={`flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer border-none ${
                      scrolled || !isHome
                        ? 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-red-900/30 dark:hover:text-red-400'
                        : 'bg-white/15 text-white hover:bg-red-500/20 hover:text-red-200'
                    }`}
                  >
                    <LogOut size={15} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className={`flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                      scrolled || !isHome
                        ? 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-blue-900/30 dark:hover:text-blue-400'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/30'
                    }`}
                  >
                    <UserCircle size={16} />
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-95"
                  >
                    <UserCircle size={16} />
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2.5 rounded-xl transition-all cursor-pointer bg-transparent border-none ${
              scrolled || !isHome ? 'hover:bg-gray-100 text-gray-700 dark:hover:bg-gray-800 dark:text-gray-200' : 'hover:bg-white/15 text-white'
            }`}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white dark:bg-gray-900 shadow-2xl overflow-hidden border-t border-gray-100 dark:border-gray-800"
          >
            <div className="px-5 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium text-[15px] ${
                      location.pathname === link.path
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-blue-400'
                    }`}
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Theme Toggle */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="flex items-center justify-between px-4 py-3.5 rounded-xl"
              >
                <span className="text-[15px] font-medium text-gray-700 dark:text-gray-200">Dark Mode</span>
                <button
                  onClick={toggleTheme}
                  className={`relative w-14 h-8 rounded-full transition-all duration-300 cursor-pointer border-none flex items-center ${
                    theme === 'dark'
                      ? 'bg-indigo-600 shadow-lg shadow-indigo-500/25'
                      : 'bg-gray-200 shadow-inner'
                  }`}
                >
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`w-6 h-6 rounded-full flex items-center justify-center shadow-md ${
                      theme === 'dark'
                        ? 'ml-[30px] bg-indigo-900'
                        : 'ml-[2px] bg-white'
                    }`}
                  >
                    {theme === 'dark' ? <Moon size={12} className="text-amber-300" /> : <Sun size={12} className="text-amber-500" />}
                  </motion.div>
                </button>
              </motion.div>

              <div className="pt-3 pb-1 space-y-2">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 px-4 py-3">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt="Avatar"
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover border-2 border-blue-200"
                        />
                      ) : (
                        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {userInitials}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{user.displayName || 'User'}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-xl text-[15px] hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400 transition-all cursor-pointer border-none"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-xl text-[15px]"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl text-[15px] shadow-lg shadow-blue-500/25"
                    >
                      <UserCircle size={18} />
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Voice Search Modal */}
      <VoiceSearch
        isOpen={showVoiceSearch}
        onClose={() => setShowVoiceSearch(false)}
      />
    </nav>
  );
}

export default Navbar;
