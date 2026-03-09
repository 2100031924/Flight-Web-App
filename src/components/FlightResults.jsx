import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, SlidersHorizontal, X, Plane, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { flightsAPI } from '../services/api';
import FilterSidebar from './FilterSidebar';
import FlightCard from './FlightCard';

function FlightResults() {
  const [searchParams] = useSearchParams();
  const searchFrom = searchParams.get('from') || '';
  const searchTo = searchParams.get('to') || '';
  const passengers = searchParams.get('passengers') || '1 Adult';
  const cabin = searchParams.get('cabin') || 'Economy';
  const tripType = searchParams.get('tripType') || 'roundtrip';

  const [routeFlights, setRouteFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch flights from API
  useEffect(() => {
    const fetchFlights = async () => {
      setLoading(true);
      setError(null);
      try {
        const searchParams = {
          from: searchFrom,
          to: searchTo,
        };
        const response = await flightsAPI.search(searchParams);
        setRouteFlights(response.flights || []);
      } catch (err) {
        console.error('Failed to fetch flights:', err);
        setError('Failed to load flights. Please try again.');
        // Fallback to local data
        setRouteFlights([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, [searchFrom, searchTo]);

  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    maxPrice: 500,
    stops: [],
    airlines: [],
    departure: [],
  });

  // Get airlines from the matched route flights for the filter sidebar
  const availableAirlines = useMemo(() => {
    return [...new Set(routeFlights.map((f) => f.airline))];
  }, [routeFlights]);

  const filteredFlights = routeFlights.filter((flight) => {
    if (flight.price > filters.maxPrice) return false;
    if (filters.stops.length > 0 && !filters.stops.includes(flight.stops)) return false;
    if (filters.airlines.length > 0 && !filters.airlines.includes(flight.airline)) return false;
    if (filters.departure.length > 0) {
      const hour = parseInt(flight.departureTime.split(':')[0]);
      const isPM = flight.departureTime.includes('PM');
      const hour24 = isPM && hour !== 12 ? hour + 12 : (!isPM && hour === 12 ? 0 : hour);
      const matchesDeparture = filters.departure.some((slot) => {
        if (slot === 'Morning') return hour24 >= 5 && hour24 < 12;
        if (slot === 'Afternoon') return hour24 >= 12 && hour24 < 17;
        if (slot === 'Evening') return hour24 >= 17 && hour24 < 21;
        if (slot === 'Night') return hour24 >= 21 || hour24 < 5;
        return true;
      });
      if (!matchesDeparture) return false;
    }
    return true;
  });

  // Derive display names for the header
  const displayFrom = searchFrom || (routeFlights.length > 0 ? routeFlights[0].from.split(' (')[0] : 'Origin');
  const displayTo = searchTo || (routeFlights.length > 0 ? routeFlights[0].to.split(' (')[0] : 'Destination');
  const capitalize = (str) => str.replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <Link to="/" className="p-2 hover:bg-white/10 rounded-xl transition-all shrink-0">
                <ArrowLeft size={20} className="text-white" />
              </Link>
              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white flex items-center gap-2 truncate">
                  {capitalize(displayFrom)}
                  <Plane size={16} className="text-blue-300 shrink-0" />
                  {capitalize(displayTo)}
                </h2>
                <p className="text-blue-200/80 text-xs sm:text-sm mt-0.5 truncate">
                  {filteredFlights.length} flight{filteredFlights.length !== 1 ? 's' : ''} found · {tripType === 'roundtrip' ? 'Round Trip' : tripType === 'oneway' ? 'One Way' : 'Multi City'} · {passengers} · {cabin}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden flex items-center gap-2 px-3.5 py-2.5 bg-white/12 hover:bg-white/20 rounded-xl text-xs sm:text-sm font-medium cursor-pointer border border-white/10 text-white transition-all shrink-0"
            >
              <SlidersHorizontal size={15} />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-[280px] shrink-0">
            <FilterSidebar filters={filters} setFilters={setFilters} availableAirlines={availableAirlines} />
          </div>

          {/* Mobile Sidebar Overlay */}
          <AnimatePresence>
            {showFilters && (
              <div className="lg:hidden fixed inset-0 z-50">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                  onClick={() => setShowFilters(false)}
                />
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                  className="absolute left-0 top-0 w-[300px] sm:w-[340px] max-w-[85vw] h-full bg-white shadow-2xl overflow-y-auto"
                >
                  <div className="flex items-center justify-between p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                    <h3 className="font-bold text-base">Filters</h3>
                    <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-xl cursor-pointer bg-transparent border-none transition-colors">
                      <X size={18} className="text-gray-500" />
                    </button>
                  </div>
                  <div className="p-4">
                    <FilterSidebar filters={filters} setFilters={setFilters} availableAirlines={availableAirlines} />
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Flight Cards */}
          <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
            {/* Sort Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white rounded-2xl p-3.5 sm:p-4 shadow-sm border border-gray-100">
              <span className="text-xs sm:text-sm text-gray-500 font-medium">
                Showing <span className="text-gray-800 font-semibold">{filteredFlights.length}</span> of {routeFlights.length} flights
              </span>
              <select className="text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 sm:px-4 py-2 outline-none cursor-pointer text-gray-600 font-medium hover:border-gray-300 transition-colors">
                <option>Sort by: Best Match</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Duration: Shortest</option>
                <option>Departure: Earliest</option>
              </select>
            </div>

            {loading ? (
              <div className="text-center py-16 sm:py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Loader2 size={40} className="animate-spin text-blue-600 mx-auto mb-4" />
                <p className="text-gray-500">Loading flights...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 sm:py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Plane size={28} className="text-red-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Failed to load flights</h3>
                <p className="text-sm text-gray-500 max-w-xs mx-auto">{error}</p>
              </div>
            ) : filteredFlights.length > 0 ? (
              filteredFlights.map((flight, index) => (
                <motion.div
                  key={flight.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.3 }}
                >
                  <FlightCard flight={flight} />
                </motion.div>
              ))
            ) : (
              <div className="text-center py-16 sm:py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Plane size={28} className="text-blue-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">No flights found</h3>
                <p className="text-sm text-gray-500 max-w-xs mx-auto">
                  {searchFrom || searchTo
                    ? 'No flights available for this route. Try a different city or adjust your filters.'
                    : 'Try adjusting your filters to see more results.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlightResults;
