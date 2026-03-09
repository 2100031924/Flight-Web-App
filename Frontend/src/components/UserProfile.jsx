import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Calendar, MapPin, CreditCard, History, Heart, Bell, Settings, LogOut, Plus, Edit, Trash2, ChevronRight, Plane, Hotel, Car } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';

function UserProfile({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const { savedTrips, priceAlerts, recentlyViewed, recentSearches } = useSearch();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <User size={16} /> },
    { id: 'saved', label: 'Saved Trips', icon: <Heart size={16} /> },
    { id: 'alerts', label: 'Price Alerts', icon: <Bell size={16} /> },
    { id: 'history', label: 'History', icon: <History size={16} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
  ];

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex"
          >
            {/* Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-100 flex flex-col">
              {/* User Info */}
              <div className="p-5 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  {user?.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {user?.displayName?.[0] || user?.email?.[0] || 'U'}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{user?.displayName || 'User'}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </nav>

              {/* Logout */}
              <div className="p-4 border-t border-gray-200">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
                <h2 className="text-lg font-bold text-gray-900">{tabs.find(t => t.id === activeTab)?.label}</h2>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {activeTab === 'overview' && <OverviewTab user={user} savedTrips={savedTrips} priceAlerts={priceAlerts} />}
                {activeTab === 'saved' && <SavedTripsTab savedTrips={savedTrips} />}
                {activeTab === 'alerts' && <PriceAlertsTab priceAlerts={priceAlerts} />}
                {activeTab === 'history' && <HistoryTab recentlyViewed={recentlyViewed} recentSearches={recentSearches} />}
                {activeTab === 'settings' && <SettingsTab />}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function OverviewTab({ user, savedTrips, priceAlerts }) {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{savedTrips.length}</p>
          <p className="text-xs text-blue-600">Saved Trips</p>
        </div>
        <div className="bg-green-50 rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{priceAlerts.length}</p>
          <p className="text-xs text-green-600">Price Alerts</p>
        </div>
        <div className="bg-purple-50 rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">0</p>
          <p className="text-xs text-purple-600">Points</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: <Plane size={20} />, label: 'Book Flight', color: 'bg-blue-100 text-blue-600' },
          { icon: <Hotel size={20} />, label: 'Book Hotel', color: 'bg-green-100 text-green-600' },
          { icon: <Car size={20} />, label: 'Rent Car', color: 'bg-purple-100 text-purple-600' },
        ].map((action, index) => (
          <button key={index} className="flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-colors">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${action.color}`}>
              {action.icon}
            </div>
            <span className="text-xs font-medium text-gray-700">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SavedTripsTab({ savedTrips }) {
  if (savedTrips.length === 0) {
    return (
      <div className="text-center py-12">
        <Heart size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500">No saved trips yet</p>
        <p className="text-sm text-gray-400">Save your favorite routes for quick booking</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {savedTrips.map((trip) => (
        <div key={trip.id} className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-900">{trip.from} → {trip.to}</p>
            <p className="text-sm text-gray-500">{trip.date || 'Flexible dates'}</p>
          </div>
          <button className="p-2 hover:bg-gray-200 rounded-lg">
            <ChevronRight size={16} className="text-gray-400" />
          </button>
        </div>
      ))}
    </div>
  );
}

function PriceAlertsTab({ priceAlerts }) {
  if (priceAlerts.length === 0) {
    return (
      <div className="text-center py-12">
        <Bell size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500">No price alerts</p>
        <p className="text-sm text-gray-400">Set alerts to get notified when prices drop</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {priceAlerts.map((alert) => (
        <div key={alert.id} className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-900">{alert.from} → {alert.to}</p>
            <p className="text-sm text-gray-500">Target: ${alert.targetPrice}</p>
          </div>
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-lg">Active</span>
        </div>
      ))}
    </div>
  );
}

function HistoryTab({ recentlyViewed, recentSearches }) {
  return (
    <div className="space-y-6">
      {/* Recent Searches */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Recent Searches</h3>
        {recentSearches.length === 0 ? (
          <p className="text-sm text-gray-500">No recent searches</p>
        ) : (
          <div className="space-y-2">
            {recentSearches.slice(0, 5).map((search) => (
              <div key={search.id} className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
                <Plane size={16} className="text-gray-400" />
                <span className="text-sm text-gray-700">{search.from} → {search.to}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recently Viewed */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Recently Viewed</h3>
        {recentlyViewed.length === 0 ? (
          <p className="text-sm text-gray-500">No recently viewed flights</p>
        ) : (
          <div className="space-y-2">
            {recentlyViewed.slice(0, 5).map((flight) => (
              <div key={flight.id} className="bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{flight.airline}</p>
                  <p className="text-xs text-gray-500">{flight.from} → {flight.to}</p>
                </div>
                <p className="text-sm font-bold text-blue-600">${flight.price}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SettingsTab() {
  return (
    <div className="space-y-4">
      {[
        { label: 'Profile Information', icon: <User size={16} /> },
        { label: 'Payment Methods', icon: <CreditCard size={16} /> },
        { label: 'Notifications', icon: <Bell size={16} /> },
        { label: 'Privacy Settings', icon: <Settings size={16} /> },
      ].map((setting, index) => (
        <button key={index} className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-gray-600">
              {setting.icon}
            </div>
            <span className="font-medium text-gray-700">{setting.label}</span>
          </div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
      ))}
    </div>
  );
}

export default UserProfile;
