import { useState } from 'react';
import { MapPin, Plane, X, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Major US airports database
const airportsData = [
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy International', lat: 40.6413, lon: -73.7781 },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles International', lat: 33.9416, lon: -118.4085 },
  { code: 'ORD', city: 'Chicago', name: "O'Hare International", lat: 41.9742, lon: -87.9073 },
  { code: 'DFW', city: 'Dallas', name: 'Dallas/Fort Worth International', lat: 32.8998, lon: -97.0403 },
  { code: 'DEN', city: 'Denver', name: 'Denver International', lat: 39.8561, lon: -104.6737 },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco International', lat: 37.6213, lon: -122.379 },
  { code: 'SEA', city: 'Seattle', name: 'Seattle-Tacoma International', lat: 47.4502, lon: -122.3088 },
  { code: 'LAS', city: 'Las Vegas', name: 'Harry Reid International', lat: 36.084, lon: -115.1537 },
  { code: 'MCO', city: 'Orlando', name: 'Orlando International', lat: 28.4312, lon: -81.3081 },
  { code: 'MIA', city: 'Miami', name: 'Miami International', lat: 25.7959, lon: -80.287 },
  { code: 'ATL', city: 'Atlanta', name: 'Hartsfield-Jackson Atlanta International', lat: 33.6407, lon: -84.4277 },
  { code: 'BOS', city: 'Boston', name: 'Boston Logan International', lat: 42.3656, lon: -71.0096 },
  { code: 'PHX', city: 'Phoenix', name: 'Phoenix Sky Harbor International', lat: 33.4373, lon: -112.0078 },
  { code: 'IAH', city: 'Houston', name: 'George Bush Intercontinental', lat: 29.9902, lon: -95.3368 },
  { code: 'EWR', city: 'Newark', name: 'Newark Liberty International', lat: 40.6895, lon: -74.1745 },
  { code: 'MSP', city: 'Minneapolis', name: 'Minneapolis-St Paul International', lat: 44.8848, lon: -93.2223 },
  { code: 'DTW', city: 'Detroit', name: 'Detroit Metropolitan Wayne County', lat: 42.2162, lon: -83.3554 },
  { code: 'PHL', city: 'Philadelphia', name: 'Philadelphia International', lat: 39.8729, lon: -75.2437 },
  { code: 'LGA', city: 'New York', name: 'LaGuardia Airport', lat: 40.7769, lon: -73.874 },
  { code: 'BWI', city: 'Baltimore', name: 'Baltimore/Washington International', lat: 39.1774, lon: -76.6684 },
  { code: 'MDW', city: 'Chicago', name: 'Chicago Midway International', lat: 41.7868, lon: -87.7522 },
  { code: 'SLC', city: 'Salt Lake City', name: 'Salt Lake City International', lat: 40.7899, lon: -111.9791 },
  { code: 'SAN', city: 'San Diego', name: 'San Diego International', lat: 32.7338, lon: -117.1933 },
  { code: 'DCA', city: 'Washington', name: 'Ronald Reagan Washington National', lat: 38.8512, lon: -77.0402 },
  { code: 'IAD', city: 'Washington', name: 'Washington Dulles International', lat: 38.9531, lon: -77.4565 },
  { code: 'TPA', city: 'Tampa', name: 'Tampa International', lat: 27.9755, lon: -82.5332 },
  { code: 'PDX', city: 'Portland', name: 'Portland International', lat: 45.5898, lon: -122.5951 },
  { code: 'HNL', city: 'Honolulu', name: 'Daniel K. Inouye International', lat: 21.3187, lon: -157.9225 },
  { code: 'AUS', city: 'Austin', name: 'Austin-Bergstrom International', lat: 30.1945, lon: -97.6699 },
  { code: 'RDU', city: 'Raleigh', name: 'Raleigh-Durham International', lat: 35.8801, lon: -78.788 },
];

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Find nearby airports within a radius
function findNearbyAirports(city, radius = 150) {
  // First find the main airport for the city
  const mainAirport = airportsData.find(
    (a) => a.city.toLowerCase() === city.toLowerCase() || a.code.toLowerCase() === city.toLowerCase()
  );

  if (!mainAirport) {
    return [];
  }

  // Find all airports within radius
  const nearby = airportsData
    .filter((a) => a.code !== mainAirport.code)
    .map((airport) => ({
      ...airport,
      distance: calculateDistance(mainAirport.lat, mainAirport.lon, airport.lat, airport.lon),
    }))
    .filter((a) => a.distance <= radius)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 5);

  return [mainAirport, ...nearby];
}

// Get alternate airports for a city
function getAlternateAirports(city) {
  const cityLower = city.toLowerCase();

  // Known airport alternatives
  const alternatives = {
    'new york': ['JFK', 'LGA', 'EWR'],
    'chicago': ['ORD', 'MDW'],
    'washington': ['DCA', 'IAD'],
    'houston': ['IAH', 'HOU'],
    'dallas': ['DFW', 'DAL'],
    'los angeles': ['LAX', 'BUR', 'SNA'],
    'san francisco': ['SFO', 'OAK', 'SJC'],
    'miami': ['MIA', 'FLL', 'PBI'],
    'boston': ['BOS', 'PVD'],
    'phoenix': ['PHX', 'AZA'],
    'seattle': ['SEA', 'BFI'],
    'atlanta': ['ATL', 'PDK'],
    'denver': ['DEN', 'EGE'],
    'las vegas': ['LAS', 'VGT'],
    'orlando': ['MCO', 'MCO'],
    'tampa': ['TPA', 'PIE'],
    'portland': ['PDX', 'HIO'],
    'san diego': ['SAN', 'SAN'],
    'minneapolis': ['MSP', 'MSP'],
    'detroit': ['DTW', 'DET'],
  };

  const codes = alternatives[cityLower] || [];
  return airportsData.filter((a) => codes.includes(a.code));
}

function NearbyAirportsSelector({ isOpen, onClose, type, value, onSelect }) {
  const [searchCity, setSearchCity] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [nearbyAirports, setNearbyAirports] = useState([]);
  const [selectedAirport, setSelectedAirport] = useState(value || '');

  // Parse city from airport code or name
  const getCityFromValue = () => {
    if (!value) return '';
    const airport = airportsData.find((a) => a.code === value);
    return airport ? airport.city : '';
  };

  const handleSearch = () => {
    if (searchCity) {
      const alternatives = getAlternateAirports(searchCity);
      if (alternatives.length > 0) {
        setNearbyAirports(alternatives);
        setSelectedCity(searchCity);
        setShowResults(true);
      } else {
        // Try finding nearby airports
        const nearby = findNearbyAirports(searchCity);
        if (nearby.length > 0) {
          setNearbyAirports(nearby);
          setSelectedCity(searchCity);
          setShowResults(true);
        }
      }
    }
  };

  const handleSelect = (airport) => {
    setSelectedAirport(airport.code);
    onSelect(airport.code);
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
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Plane size={20} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Nearby Airports</h3>
                  <p className="text-sm text-gray-500">Search alternatives for {type}</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            {/* Current Selection */}
            {value && (
              <div className="px-5 py-3 bg-blue-50 border-b border-blue-100">
                <p className="text-xs text-blue-600 font-medium">Current selection</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-bold text-gray-900">
                    {airportsData.find((a) => a.code === value)?.city || value}
                  </span>
                  <span className="text-gray-500">({value})</span>
                </div>
              </div>
            )}

            {/* Search */}
            <div className="p-5">
              <div className="relative">
                <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Enter city name (e.g., New York, Chicago)"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <button
                onClick={handleSearch}
                className="w-full mt-3 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
              >
                Search Nearby Airports
              </button>
            </div>

            {/* Results */}
            {showResults && nearbyAirports.length > 0 && (
              <div className="px-5 pb-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Airports near {selectedCity}
                </p>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {nearbyAirports.map((airport) => (
                    <button
                      key={airport.code}
                      onClick={() => handleSelect(airport)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all ${
                        selectedAirport === airport.code
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="text-left">
                        <p className="font-semibold text-gray-900">
                          {airport.city}
                          {airport.distance && (
                            <span className="text-xs text-gray-500 ml-2">
                              ({airport.distance.toFixed(0)} mi)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">{airport.name}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-blue-600">{airport.code}</span>
                        {selectedAirport === airport.code && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Routes */}
            {!showResults && (
              <div className="px-5 pb-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Popular Airport Searches</p>
                <div className="space-y-2">
                  {['New York', 'Chicago', 'Los Angeles', 'San Francisco', 'Miami'].map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSearchCity(city);
                        setTimeout(handleSearch, 100);
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all"
                    >
                      <span className="font-medium text-gray-700">{city}</span>
                      <ChevronDown size={16} className="text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Toggle component for SearchCard
function NearbyAirportsToggle({ enabled, onToggle, onSelectAirport, type, value }) {
  const [showSelector, setShowSelector] = useState(false);

  return (
    <>
      <label className="flex items-center gap-2 cursor-pointer group">
        <div
          onClick={() => onToggle(!enabled)}
          className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
            enabled ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        >
          <motion.div
            layout
            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
              enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </div>
        <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
          Search nearby airports
        </span>
      </label>

      {enabled && (
        <button
          onClick={() => setShowSelector(true)}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          {value ? `(${value})` : 'Select Airport'}
        </button>
      )}

      <NearbyAirportsSelector
        isOpen={showSelector}
        onClose={() => setShowSelector(false)}
        type={type}
        value={value}
        onSelect={onSelectAirport}
      />
    </>
  );
}

export { NearbyAirportsSelector, NearbyAirportsToggle, airportsData };
export default NearbyAirportsToggle;
