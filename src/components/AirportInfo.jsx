import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Plane, Coffee, Wifi, Briefcase, ShoppingBag, Accessibility, Phone, Clock, Star, ExternalLink, Navigation, DollarSign, Utensils, Dumbbell, Car, Building2 } from 'lucide-react';

const airportData = {
  'JFK': {
    name: 'John F. Kennedy International Airport',
    city: 'New York',
    terminals: 6,
    lounges: 15,
    restaurants: 45,
    shops: 80,
    rating: 4.2,
    amenities: ['Free WiFi', 'Duty Free', 'Currency Exchange', 'Luggage Storage', 'Pet Relief'],
    transport: ['AirTrain', 'Taxi', 'Ride Share', 'Bus', 'Car Rental'],
    description: 'One of the busiest international air passenger gateways in North America.',
  },
  'LAX': {
    name: 'Los Angeles International Airport',
    city: 'Los Angeles',
    terminals: 9,
    lounges: 20,
    restaurants: 50,
    shops: 90,
    rating: 4.0,
    amenities: ['Free WiFi', 'Duty Free', 'Currency Exchange', 'Airport Hotel', 'Spa'],
    transport: ['Shuttle', 'Taxi', 'Ride Share', 'Metro', 'Car Rental'],
    description: 'The busiest and largest airport in the Greater Los Angeles area.',
  },
  'ORD': {
    name: "O'Hare International Airport",
    city: 'Chicago',
    terminals: 4,
    lounges: 18,
    restaurants: 40,
    shops: 70,
    rating: 4.1,
    amenities: ['Free WiFi', 'Duty Free', 'Currency Exchange', 'Airport Hotel', 'Museum'],
    transport: ['CTA Train', 'Taxi', 'Ride Share', 'Bus', 'Car Rental'],
    description: 'One of the world\'s busiest airports and a major hub for United Airlines.',
  },
  'SFO': {
    name: 'San Francisco International Airport',
    city: 'San Francisco',
    terminals: 4,
    lounges: 12,
    restaurants: 35,
    shops: 60,
    rating: 4.3,
    amenities: ['Free WiFi', 'Duty Free', 'SFO Museum', 'Yoga Room', 'Aquarium'],
    transport: ['BART', 'Taxi', 'Ride Share', 'Bus', 'Car Rental'],
    description: 'Known for its sustainable design and excellent customer service.',
  },
  'MIA': {
    name: 'Miami International Airport',
    city: 'Miami',
    terminals: 3,
    lounges: 14,
    restaurants: 38,
    shops: 65,
    rating: 4.1,
    amenities: ['Free WiFi', 'Duty Free', 'Currency Exchange', 'Spa', 'Golf Simulator'],
    transport: ['Metrorail', 'Taxi', 'Ride Share', 'Bus', 'Car Rental'],
    description: 'The busiest airport in Florida and a major gateway to Latin America.',
  },
};

const terminalInfo = {
  'JFK': {
    'Terminal 1': ['Delta Air Lines', 'Air France', 'Korean Air', 'Aeromexico'],
    'Terminal 4': ['JetBlue', 'American Airlines', 'British Airways', 'Emirates'],
    'Terminal 5': ['JetBlue (Domestic)'],
    'Terminal 7': ['British Airways', 'ANA', 'Air Canada'],
    'Terminal 8': ['American Airlines', 'Qatar Airways', 'Etihad'],
  },
};

function AirportCard({ code, data, onSelect }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={() => onSelect(code)}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden cursor-pointer transition-all"
    >
      <div className="h-32 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
        <div className="text-center">
          <p className="text-3xl font-bold text-white">{code}</p>
          <p className="text-blue-100 text-sm">{data.city}</p>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-sm mb-1 truncate">{data.name}</h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{data.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-current" />
            <span className="text-xs font-medium text-gray-700">{data.rating}</span>
          </div>
          <span className="text-xs text-blue-600 font-medium">{data.terminals} Terminals</span>
        </div>
      </div>
    </motion.div>
  );
}

function AirportInfoPage({ selectedAirport, onClose }) {
  const data = airportData[selectedAirport];
  const navigate = useNavigate();

  if (!data) return null;

  const terminals = terminalInfo[selectedAirport] || {};

  const handleSearchFlights = () => {
    // Navigate to flight search with the airport city as destination
    navigate(`/?from=&to=${encodeURIComponent(data.city)}&search=true`);
  };

  const handleGetDirections = () => {
    // Open Google Maps with the airport location
    const query = encodeURIComponent(`${data.name}, ${data.city}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold">{selectedAirport}</h2>
            <p className="text-blue-100">{data.name}</p>
            <p className="text-blue-100 text-sm mt-1">{data.city}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-xl"
          >
            <span className="text-white text-xl">&times;</span>
          </button>
        </div>
        <p className="text-blue-100 text-sm mt-4">{data.description}</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Terminals', value: data.terminals, icon: <Building2 size={16} /> },
          { label: 'Lounges', value: data.lounges, icon: <Coffee size={16} /> },
          { label: 'Restaurants', value: data.restaurants, icon: <Utensils size={16} /> },
          { label: 'Shops', value: data.shops, icon: <ShoppingBag size={16} /> },
        ].map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-xl p-3 text-center">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2 text-blue-600">
              {stat.icon}
            </div>
            <p className="text-xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Amenities */}
      <div>
        <h3 className="font-bold text-gray-900 mb-3">Amenities</h3>
        <div className="flex flex-wrap gap-2">
          {data.amenities.map((amenity, index) => (
            <span
              key={index}
              className="px-3 py-1.5 bg-gray-100 rounded-lg text-xs font-medium text-gray-700"
            >
              {amenity}
            </span>
          ))}
        </div>
      </div>

      {/* Transport */}
      <div>
        <h3 className="font-bold text-gray-900 mb-3">Transportation</h3>
        <div className="grid grid-cols-5 gap-2">
          {data.transport.map((option, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-3 text-center"
            >
              <Car size={16} className="mx-auto text-gray-500 mb-1" />
              <span className="text-xs font-medium text-gray-700">{option}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Terminals */}
      {Object.keys(terminals).length > 0 && (
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Terminal Information</h3>
          <div className="space-y-2">
            {Object.entries(terminals).map(([terminal, airlines]) => (
              <div key={terminal} className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{terminal}</h4>
                <div className="flex flex-wrap gap-2">
                  {airlines.map((airline, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-white rounded-lg text-xs text-gray-600"
                    >
                      {airline}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={handleSearchFlights}
          className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors cursor-pointer border-none"
        >
          Search Flights
        </button>
        <button
          onClick={handleGetDirections}
          className="px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors cursor-pointer border-none"
        >
          Get Directions
        </button>
      </div>
    </motion.div>
  );
}

function AirportInfo() {
  const [selectedAirport, setSelectedAirport] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Airport <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Information</span>
            </h1>
            <p className="text-blue-200/80 text-sm sm:text-base max-w-xl mx-auto">
              Find terminal info, lounges, amenities, and transportation options.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {selectedAirport ? (
          <div>
            <button
              onClick={() => setSelectedAirport(null)}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4"
            >
              <Navigation size={16} />
              Back to all airports
            </button>
            <AirportInfoPage
              selectedAirport={selectedAirport}
              onClose={() => setSelectedAirport(null)}
            />
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Airports</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {Object.entries(airportData).map(([code, data]) => (
                <AirportCard
                  key={code}
                  code={code}
                  data={data}
                  onSelect={setSelectedAirport}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AirportInfo;
