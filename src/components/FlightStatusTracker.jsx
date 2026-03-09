import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plane, Search, Clock, MapPin, Calendar, CheckCircle, AlertCircle, Info, RefreshCw } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

// Mock flight status data
function generateFlightStatus(flightNumber) {
  const airlines = {
    'DL': { name: 'Delta Air Lines', color: 'bg-red-500' },
    'UA': { name: 'United Airlines', color: 'bg-blue-500' },
    'AA': { name: 'American Airlines', color: 'bg-red-600' },
    'B6': { name: 'JetBlue Airways', color: 'bg-blue-400' },
    'WN': { name: 'Southwest Airlines', color: 'bg-orange-500' },
    'NK': { name: 'Spirit Airlines', color: 'yellow-500' },
    'AS': { name: 'Alaska Airlines', color: 'bg-blue-600' },
  };

  const prefix = flightNumber.substring(0, 2).toUpperCase();
  const number = flightNumber.substring(2);
  const airline = airlines[prefix] || { name: 'Unknown Airline', color: 'bg-gray-500' };

  const statuses = ['On Time', 'On Time', 'On Time', 'Delayed', 'Boarding', 'Departed', 'Arrived'];
  const status = statuses[Math.floor(Math.random() * statuses.length)];

  const statusInfo = {
    'On Time': { color: 'text-green-600', bg: 'bg-green-50', icon: <CheckCircle size={16} /> },
    'Delayed': { color: 'text-amber-600', bg: 'bg-amber-50', icon: <AlertCircle size={16} /> },
    'Boarding': { color: 'text-blue-600', bg: 'bg-blue-50', icon: <Info size={16} /> },
    'Departed': { color: 'text-purple-600', bg: 'bg-purple-50', icon: <Plane size={16} /> },
    'Arrived': { color: 'text-green-600', bg: 'bg-green-50', icon: <CheckCircle size={16} /> },
  };

  const airports = [
    { code: 'JFK', city: 'New York', name: 'John F. Kennedy International' },
    { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles International' },
    { code: 'ORD', city: 'Chicago', name: "O'Hare International" },
    { code: 'SFO', city: 'San Francisco', name: 'San Francisco International' },
    { code: 'MIA', city: 'Miami', name: 'Miami International' },
    { code: 'SEA', city: 'Seattle', name: 'Seattle-Tacoma International' },
  ];

  const origin = airports[Math.floor(Math.random() * airports.length)];
  const destination = airports[(airports.indexOf(origin) + 1) % airports.length];

  // Generate times
  const scheduledDeparture = new Date();
  scheduledDeparture.setHours(8 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 60));

  const scheduledArrival = new Date(scheduledDeparture);
  scheduledArrival.setHours(scheduledDeparture.getHours() + 2 + Math.floor(Math.random() * 6));

  const actualDeparture = new Date(scheduledDeparture);
  if (status === 'Delayed') {
    actualDeparture.setMinutes(actualDeparture.getMinutes() + 15 + Math.floor(Math.random() * 45));
  } else if (status === 'Departed' || status === 'Arrived') {
    actualDeparture.setMinutes(actualDeparture.getMinutes() + Math.floor(Math.random() * 20));
  }

  const actualArrival = new Date(actualDeparture);
  actualArrival.setHours(actualArrival.getHours() + 2 + Math.floor(Math.random() * 6));

  // Calculate delay
  const delayMinutes = Math.round((actualDeparture - scheduledDeparture) / 60000);

  return {
    flightNumber: `${prefix}${number}`,
    airline: airline.name,
    airlineCode: prefix,
    status,
    statusInfo: statusInfo[status],
    origin,
    destination,
    scheduledDeparture: scheduledDeparture.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    scheduledArrival: scheduledArrival.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    actualDeparture: actualDeparture.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    actualArrival: actualArrival.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    scheduledDate: scheduledDeparture.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    delay: delayMinutes,
    aircraft: ['Boeing 737-800', 'Airbus A320', 'Boeing 777-300', 'Airbus A321'][Math.floor(Math.random() * 4)],
    gate: `${String.fromCharCode(65 + Math.floor(Math.random() * 6))}${Math.floor(Math.random() * 30) + 1}`,
    terminal: Math.floor(Math.random() * 4) + 1,
  };
}

function FlightStatusTracker({ isOpen, onClose }) {
  const [flightNumber, setFlightNumber] = useState('');
  const [flightStatus, setFlightStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recentSearches, setRecentSearches] = useState(['DL1234', 'UA567', 'AA890']);

  const handleSearch = () => {
    if (!flightNumber.trim()) {
      setError('Please enter a flight number');
      return;
    }

    // Validate flight number format
    const regex = /^[A-Za-z]{2}\d{1,4}$/;
    if (!regex.test(flightNumber.trim())) {
      setError('Invalid format. Use: AA123 or DL1234');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      setFlightStatus(generateFlightStatus(flightNumber.toUpperCase()));
      setLoading(false);

      // Add to recent searches
      if (!recentSearches.includes(flightNumber.toUpperCase())) {
        setRecentSearches([flightNumber.toUpperCase(), ...recentSearches.slice(0, 4)]);
      }
    }, 1500);
  };

  const handleRecentSearch = (number) => {
    setFlightNumber(number);
    setTimeout(handleSearch, 100);
  };

  const handleRefresh = () => {
    if (flightNumber) {
      handleSearch();
    }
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
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Plane size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Flight Status</h3>
                    <p className="text-sm text-gray-500">Track your flight in real-time</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Search Input */}
              <div className="mt-4 flex gap-2">
                <div className="flex-1 relative">
                  <Plane size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={flightNumber}
                    onChange={(e) => {
                      setFlightNumber(e.target.value.toUpperCase());
                      setError('');
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Enter flight number (e.g., DL123)"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 font-mono uppercase"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="px-5 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {loading ? <RefreshCw size={16} className="animate-spin" /> : <Search size={16} />}
                  <span className="hidden sm:inline">Track</span>
                </button>
              </div>

              {error && (
                <p className="text-sm text-red-500 mt-2">{error}</p>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              {/* Recent Searches */}
              {!flightStatus && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Recent Searches</p>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((number) => (
                      <button
                        key={number}
                        onClick={() => handleRecentSearch(number)}
                        className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium text-gray-700 transition-colors"
                      >
                        {number}
                      </button>
                    ))}
                  </div>

                  {/* Sample Flights */}
                  <p className="text-sm font-semibold text-gray-700 mt-6 mb-3">Try these examples</p>
                  <div className="space-y-2">
                    {['DL1234', 'UA567', 'AA890', 'B6123'].map((number) => (
                      <button
                        key={number}
                        onClick={() => handleRecentSearch(number)}
                        className="w-full flex items-center justify-between p-3 bg-white border border-gray-100 hover:border-gray-200 rounded-xl transition-colors"
                      >
                        <span className="font-mono font-bold text-gray-900">{number}</span>
                        <span className="text-sm text-gray-500">Track status</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Flight Status Result */}
              {flightStatus && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Status Banner */}
                  <div className={`${flightStatus.statusInfo.bg} border border-gray-200 rounded-2xl p-4`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {flightStatus.statusInfo.icon}
                        <span className={`text-lg font-bold ${flightStatus.statusInfo.color}`}>
                          {flightStatus.status}
                        </span>
                      </div>
                      <button
                        onClick={handleRefresh}
                        className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                      >
                        <RefreshCw size={16} className="text-gray-500" />
                      </button>
                    </div>
                    {flightStatus.delay > 0 && (
                      <p className="text-sm text-amber-600 mt-1">
                        Delayed by {flightStatus.delay} minutes
                      </p>
                    )}
                  </div>

                  {/* Flight Info */}
                  <div className="bg-white border border-gray-100 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">{flightStatus.flightNumber}</p>
                        <p className="text-sm text-gray-500">{flightStatus.airline}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Aircraft</p>
                        <p className="font-semibold text-gray-900">{flightStatus.aircraft}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <p className="text-gray-500">Terminal</p>
                        <p className="font-bold text-gray-900">T{flightStatus.terminal}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Gate</p>
                        <p className="font-bold text-gray-900">{flightStatus.gate}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Date</p>
                        <p className="font-bold text-gray-900">{flightStatus.scheduledDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Route */}
                  <div className="bg-white border border-gray-100 rounded-2xl p-4">
                    <div className="flex items-center gap-4">
                      {/* Origin */}
                      <div className="flex-1">
                        <p className="text-xl font-bold text-gray-900">{flightStatus.origin.code}</p>
                        <p className="text-sm text-gray-500">{flightStatus.origin.city}</p>
                        <div className="mt-2 pt-2 border-t border-gray-100">
                          <p className="text-xs text-gray-500">Scheduled</p>
                          <p className="font-semibold text-gray-900">{flightStatus.scheduledDeparture}</p>
                        </div>
                        {flightStatus.status !== 'On Time' && (
                          <div className="mt-1">
                            <p className="text-xs text-gray-500">Actual</p>
                            <p className="font-semibold text-blue-600">{flightStatus.actualDeparture}</p>
                          </div>
                        )}
                      </div>

                      {/* Flight Path */}
                      <div className="flex flex-col items-center px-2">
                        <Plane size={20} className="text-blue-500 mb-1" />
                        <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-gray-200 via-blue-400 to-gray-200 rounded-full" />
                        <p className="text-xs text-gray-500 mt-1">2h 45m</p>
                      </div>

                      {/* Destination */}
                      <div className="flex-1 text-right">
                        <p className="text-xl font-bold text-gray-900">{flightStatus.destination.code}</p>
                        <p className="text-sm text-gray-500">{flightStatus.destination.city}</p>
                        <div className="mt-2 pt-2 border-t border-gray-100">
                          <p className="text-xs text-gray-500">Scheduled</p>
                          <p className="font-semibold text-gray-900">{flightStatus.scheduledArrival}</p>
                        </div>
                        {flightStatus.status !== 'On Time' && (
                          <div className="mt-1">
                            <p className="text-xs text-gray-500">Est. Arrival</p>
                            <p className="font-semibold text-blue-600">{flightStatus.actualArrival}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FlightStatusTracker;
