import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Plane, Search, Globe, ZoomIn, ZoomOut, RotateCcw, Info, Star, Calendar, Users } from 'lucide-react';

// Popular destinations with coordinates
const popularDestinations = [
  { id: 1, city: 'New York', code: 'JFK', country: 'USA', lat: 40.7128, lon: -74.006, price: 129, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400', rating: 4.8, description: 'The city that never sleeps' },
  { id: 2, city: 'Los Angeles', code: 'LAX', country: 'USA', lat: 34.0522, lon: -118.2437, price: 149, image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=400', rating: 4.7, description: 'City of Angels' },
  { id: 3, city: 'London', code: 'LHR', country: 'UK', lat: 51.5074, lon: -0.1278, price: 450, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400', rating: 4.9, description: 'Historic royal capital' },
  { id: 4, city: 'Paris', code: 'CDG', country: 'France', lat: 48.8566, lon: 2.3522, price: 420, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400', rating: 4.8, description: 'City of Love' },
  { id: 5, city: 'Tokyo', code: 'NRT', country: 'Japan', lat: 35.6762, lon: 139.6503, price: 680, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400', rating: 4.9, description: 'Modern metropolis' },
  { id: 6, city: 'Dubai', code: 'DXB', country: 'UAE', lat: 25.2048, lon: 55.2708, price: 550, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400', rating: 4.7, description: 'Luxury in the desert' },
  { id: 7, city: 'Singapore', code: 'SIN', country: 'Singapore', lat: 1.3521, lon: 103.8198, price: 620, image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400', rating: 4.8, description: 'Garden city' },
  { id: 8, city: 'Sydney', code: 'SYD', country: 'Australia', lat: -33.8688, lon: 151.2093, price: 780, image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400', rating: 4.8, description: 'Harbor city' },
  { id: 9, city: 'Miami', code: 'MIA', country: 'USA', lat: 25.7617, lon: -80.1918, price: 99, image: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=400', rating: 4.6, description: 'Beach paradise' },
  { id: 10, city: 'San Francisco', code: 'SFO', country: 'USA', lat: 37.7749, lon: -122.4194, price: 139, image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400', rating: 4.7, description: 'Golden Gate City' },
  { id: 11, city: 'Rome', code: 'FCO', country: 'Italy', lat: 41.9028, lon: 12.4964, price: 480, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400', rating: 4.9, description: 'Eternal City' },
  { id: 12, city: 'Bangkok', code: 'BKK', country: 'Thailand', lat: 13.7563, lon: 100.5018, price: 520, image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w: 4.6, description: 'Land of Sm=400', ratingiles' },
];

// US destinations
const usDestinations = [
  { city: 'New York', code: 'JFK', price: 129 },
  { city: 'Los Angeles', code: 'LAX', price: 149 },
  { city: 'Miami', code: 'MIA', price: 99 },
  { city: 'Chicago', code: 'ORD', price: 119 },
  { city: 'San Francisco', code: 'SFO', price: 139 },
  { city: 'Las Vegas', code: 'LAS', price: 89 },
  { city: 'Seattle', code: 'SEA', price: 129 },
  { city: 'Denver', code: 'DEN', price: 109 },
];

function InteractiveMap({ isOpen, onClose, onSelectDestination }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [hoveredDestination, setHoveredDestination] = useState(null);
  const [viewMode, setViewMode] = useState('world'); // 'world' or 'us'
  const [zoom, setZoom] = useState(1);

  const filteredDestinations = popularDestinations.filter(dest =>
    dest.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (destination) => {
    setSelectedDestination(destination);
  };

  const handleConfirm = () => {
    if (selectedDestination) {
      onSelectDestination(selectedDestination);
      onClose();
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
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Globe size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Interactive Map</h3>
                    <p className="text-sm text-gray-500">Select your dream destination</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Search */}
              <div className="mt-4 flex gap-3">
                <div className="relative flex-1">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search destinations..."
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <button
                    onClick={() => setViewMode('world')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      viewMode === 'world' ? 'bg-white shadow text-gray-900' : 'text-gray-600'
                    }`}
                  >
                    World
                  </button>
                  <button
                    onClick={() => setViewMode('us')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      viewMode === 'us' ? 'bg-white shadow text-gray-900' : 'text-gray-600'
                    }`}
                  >
                    US
                  </button>
                </div>
              </div>
            </div>

            {/* Map Area */}
            <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden" style={{ minHeight: '400px' }}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-30">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="blue" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Map Content */}
              <div className="relative w-full h-full flex items-center justify-center p-8">
                {viewMode === 'world' ? (
                  // World Map View - Simplified
                  <div className="relative w-full max-w-3xl" style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}>
                    {/* Continents (Simplified) */}
                    {/* North America */}
                    <motion.div
                      className="absolute cursor-pointer"
                      style={{ top: '20%', left: '10%', width: '30%' }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="bg-blue-200/50 rounded-full aspect-[1.5/1] flex items-center justify-center">
                        <span className="text-blue-800/60 text-xs font-medium">North America</span>
                      </div>
                    </motion.div>

                    {/* South America */}
                    <motion.div
                      className="absolute cursor-pointer"
                      style={{ top: '55%', left: '20%', width: '15%' }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="bg-green-200/50 rounded-full aspect-[1/1.2] flex items-center justify-center">
                        <span className="text-green-800/60 text-xs font-medium">S. America</span>
                      </div>
                    </motion.div>

                    {/* Europe */}
                    <motion.div
                      className="absolute cursor-pointer"
                      style={{ top: '18%', left: '45%', width: '12%' }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="bg-purple-200/50 rounded-full aspect-[1/1] flex items-center justify-center">
                        <span className="text-purple-800/60 text-xs font-medium">Europe</span>
                      </div>
                    </motion.div>

                    {/* Africa */}
                    <motion.div
                      className="absolute cursor-pointer"
                      style={{ top: '40%', left: '45%', width: '15%' }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="bg-amber-200/50 rounded-full aspect-[1/1.2] flex items-center justify-center">
                        <span className="text-amber-800/60 text-xs font-medium">Africa</span>
                      </div>
                    </motion.div>

                    {/* Asia */}
                    <motion.div
                      className="absolute cursor-pointer"
                      style={{ top: '15%', left: '60%', width: '30%' }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="bg-red-200/50 rounded-full aspect-[1.5/1] flex items-center justify-center">
                        <span className="text-red-800/60 text-xs font-medium">Asia</span>
                      </div>
                    </motion.div>

                    {/* Australia */}
                    <motion.div
                      className="absolute cursor-pointer"
                      style={{ top: '60%', left: '75%', width: '15%' }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="bg-teal-200/50 rounded-full aspect-[1/1] flex items-center justify-center">
                        <span className="text-teal-800/60 text-xs font-medium">Australia</span>
                      </div>
                    </motion.div>

                    {/* Destination Pins */}
                    {filteredDestinations.map((dest, index) => (
                      <motion.button
                        key={dest.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleSelect(dest)}
                        onMouseEnter={() => setHoveredDestination(dest)}
                        onMouseLeave={() => setHoveredDestination(null)}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                          selectedDestination?.id === dest.id ? 'z-20' : 'z-10'
                        }`}
                        style={{
                          left: `${20 + ((dest.lon + 180) / 360) * 60}%`,
                          top: `${80 - ((dest.lat + 90) / 180) * 60}%`,
                        }}
                      >
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ repeat: Infinity, duration: 2, delay: index * 0.1 }}
                          className={`relative ${selectedDestination?.id === dest.id ? '' : 'group'}`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all ${
                            selectedDestination?.id === dest.id
                              ? 'bg-blue-600 scale-125'
                              : hoveredDestination?.id === dest.id
                                ? 'bg-blue-500 scale-110'
                                : 'bg-white hover:bg-blue-50'
                          }`}>
                            <MapPin size={14} className={
                              selectedDestination?.id === dest.id || hoveredDestination?.id === dest.id
                                ? 'text-white'
                                : 'text-blue-600'
                            } />
                          </div>
                          {/* Pulse animation */}
                          <div className={`absolute inset-0 rounded-full ${
                            selectedDestination?.id === dest.id ? 'bg-blue-600' : 'bg-blue-400'
                          } animate-ping opacity-75`} />
                        </motion.div>

                        {/* Tooltip */}
                        {hoveredDestination?.id === dest.id && selectedDestination?.id !== dest.id && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-white rounded-xl shadow-xl whitespace-nowrap z-30"
                          >
                            <p className="text-xs font-bold text-gray-900">{dest.city}</p>
                            <p className="text-xs text-gray-500">from ${dest.price}</p>
                          </motion.div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  // US Map View - Simplified
                  <div className="relative w-full max-w-2xl">
                    {/* Simplified US Regions */}
                    <div className="grid grid-cols-4 gap-4">
                      {usDestinations.map((dest, index) => (
                        <motion.button
                          key={dest.code}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => handleSelect(popularDestinations.find(d => d.code === dest.code) || dest)}
                          className={`p-4 rounded-2xl transition-all ${
                            selectedDestination?.code === dest.code
                              ? 'bg-blue-600 shadow-lg shadow-blue-500/30'
                              : 'bg-white hover:shadow-md'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className={`font-bold ${
                              selectedDestination?.code === dest.code ? 'text-white' : 'text-gray-900'
                            }`}>
                              {dest.city}
                            </span>
                            <MapPin size={14} className={
                              selectedDestination?.code === dest.code ? 'text-white' : 'text-blue-500'
                            } />
                          </div>
                          <p className={`text-sm ${
                            selectedDestination?.code === dest.code ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            from <span className="font-bold">${dest.price}</span>
                          </p>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Zoom Controls */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                <button
                  onClick={() => setZoom(Math.min(2, zoom + 0.2))}
                  className="p-2 bg-white rounded-xl shadow-lg hover:bg-gray-50"
                >
                  <ZoomIn size={18} className="text-gray-600" />
                </button>
                <button
                  onClick={() => setZoom(Math.max(0.5, zoom - 0.2))}
                  className="p-2 bg-white rounded-xl shadow-lg hover:bg-gray-50"
                >
                  <ZoomOut size={18} className="text-gray-600" />
                </button>
                <button
                  onClick={() => setZoom(1)}
                  className="p-2 bg-white rounded-xl shadow-lg hover:bg-gray-50"
                >
                  <RotateCcw size={18} className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Selected Destination Info */}
            {selectedDestination && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-5 py-4 bg-gray-50 border-t border-gray-100"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={selectedDestination.image}
                    alt={selectedDestination.city}
                    className="w-20 h-14 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">{selectedDestination.city}</h4>
                      <span className="text-xs bg-gray-200 px-2 py-0.5 rounded text-gray-600">
                        {selectedDestination.code}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{selectedDestination.description}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-amber-500">
                        <Star size={12} className="fill-current" />
                        {selectedDestination.rating}
                      </span>
                      <span className="text-sm font-bold text-blue-600">from ${selectedDestination.price}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-4 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={!selectedDestination}
                className="flex-1 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Plane size={16} />
                Select Destination
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default InteractiveMap;
