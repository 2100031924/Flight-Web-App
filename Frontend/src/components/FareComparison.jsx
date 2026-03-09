import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Clock, Plane, ExternalLink, Filter, Check } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

function FareComparison({ isOpen, onClose, from, to, selectedFlight, onSelectFlight }) {
  const { formatPrice } = useCurrency();
  const [sortBy, setSortBy] = useState('price');

  // Generate mock fare comparisons for the same route
  const generateFareComparisons = () => {
    const basePrice = selectedFlight?.price || 150;
    const airlines = [
      { name: 'Delta Air Lines', code: 'DL', logo: 'https://www.gstatic.com/flights/airline_logos/70px/DL.png' },
      { name: 'United Airlines', code: 'UA', logo: 'https://www.gstatic.com/flights/airline_logos/70px/UA.png' },
      { name: 'American Airlines', code: 'AA', logo: 'https://www.gstatic.com/flights/airline_logos/70px/AA.png' },
      { name: 'JetBlue Airways', code: 'B6', logo: 'https://www.gstatic.com/flights/airline_logos/70px/B6.png' },
      { name: 'Southwest Airlines', code: 'WN', logo: 'https://www.gstatic.com/flights/airline_logos/70px/WN.png' },
      { name: 'Spirit Airlines', code: 'NK', logo: 'https://www.gstatic.com/flights/airline_logos/70px/NK.png' },
    ];

    return airlines.map((airline, index) => {
      // Add some variation to prices
      const variation = (Math.random() - 0.5) * 60;
      const price = Math.max(79, Math.round(basePrice + variation));
      const isSelected = selectedFlight?.airline === airline.name;

      return {
        ...airline,
        id: index + 1,
        price,
        originalPrice: Math.round(price * 1.2),
        departureTime: `${8 + index}:00 AM`,
        arrivalTime: `${11 + index}:30 AM`,
        duration: `${3 + Math.floor(index / 2)}h ${30 + (index * 10) % 60}m`,
        stops: index === 0 ? 'Non-stop' : index === 1 ? 'Non-stop' : '1 Stop',
        discount: Math.round((1 - price / (basePrice * 1.2)) * 100),
        features: generateAirlineFeatures(airline.code),
      };
    }).sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'duration') return parseInt(a.duration) - parseInt(b.duration);
      if (sortBy === 'stops') return a.stops.localeCompare(b.stops);
      return 0;
    });
  };

  const generateAirlineFeatures = (code) => {
    const features = {
      DL: ['Free checked bag', 'Main Cabin+', 'Priority boarding'],
      UA: ['United Economy', 'Basic Economy option', 'Star Alliance'],
      AA: ['Main Cabin', 'Admirals Club', 'Group 1 boarding'],
      B6: ['Blue Basic', 'Even More Space', 'Free LiveTV'],
      NK: ['Economy', 'Big Front Seat', 'Short Cut Security'],
      WN: ['Business Select', 'Early Bird', '2 Free Bags'],
    };
    return features[code] || ['Standard Economy'];
  };

  const comparisons = generateFareComparisons();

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
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Compare Fares</h3>
                  <p className="text-sm text-gray-500">
                    {from} to {to} • Same date, different airlines
                  </p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Sort Options */}
              <div className="flex items-center gap-2 mt-4">
                <Filter size={14} className="text-gray-400" />
                <span className="text-xs text-gray-500">Sort by:</span>
                {[
                  { value: 'price', label: 'Price' },
                  { value: 'duration', label: 'Duration' },
                  { value: 'stops', label: 'Stops' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      sortBy === option.value
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Flight List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {comparisons.map((flight, index) => (
                <motion.div
                  key={flight.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-white rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedFlight?.airline === flight.name
                      ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                      : 'border-gray-100 hover:border-gray-200 hover:shadow-md'
                  }`}
                  onClick={() => onSelectFlight(flight)}
                >
                  <div className="p-4">
                    {/* Airline & Price Row */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center p-1">
                          <Plane size={20} className="text-gray-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{flight.name}</p>
                          <p className="text-xs text-gray-500">{flight.code} • {flight.duration}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          {flight.discount > 0 && (
                            <span className="text-xs text-gray-400 line-through">
                              {formatPrice(flight.originalPrice)}
                            </span>
                          )}
                          <span className="text-xl font-bold text-green-600">
                            {formatPrice(flight.price)}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500">per person</p>
                      </div>
                    </div>

                    {/* Flight Times */}
                    <div className="flex items-center gap-4 mb-3">
                      <div className="text-center">
                        <p className="font-bold text-gray-900">{flight.departureTime}</p>
                        <p className="text-xs text-gray-500">{from.split('(')[1]?.replace(')', '') || from}</p>
                      </div>
                      <div className="flex-1 flex flex-col items-center">
                        <p className="text-[10px] text-gray-400 flex items-center gap-1">
                          <Clock size={10} />
                          {flight.duration}
                        </p>
                        <div className="w-full flex items-center mt-1">
                          <div className="h-[2px] flex-1 bg-gradient-to-r from-gray-200 to-gray-200 rounded-full" />
                          <div className="mx-2 p-1 bg-gray-100 rounded-full">
                            <Plane size={10} className="text-gray-400" />
                          </div>
                          <div className="h-[2px] flex-1 bg-gradient-to-r from-gray-200 to-gray-200 rounded-full" />
                        </div>
                        <span className={`text-[10px] font-medium mt-1 px-2 py-0.5 rounded-full ${
                          flight.stops === 'Non-stop'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}>
                          {flight.stops}
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-gray-900">{flight.arrivalTime}</p>
                        <p className="text-xs text-gray-500">{to.split('(')[1]?.replace(')', '') || to}</p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1">
                      {flight.features.slice(0, 3).map((feature, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-2 py-1 bg-gray-50 text-gray-600 rounded-lg"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Selected Indicator */}
                  {selectedFlight?.airline === flight.name && (
                    <div className="px-4 pb-3 flex items-center justify-end">
                      <span className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                        <Check size={14} />
                        Selected
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-4 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (selectedFlight) {
                    onSelectFlight(selectedFlight);
                    onClose();
                  }
                }}
                disabled={!selectedFlight}
                className="flex-1 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Select This Flight
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FareComparison;
