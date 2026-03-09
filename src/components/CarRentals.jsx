import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car, MapPin, Search, Calendar, Star, Users, Fuel, Settings, ArrowRight, Shield, Clock, Award, X, Loader2 } from 'lucide-react';
import { carsAPI } from '../services/api';

function CarRentals() {
  const navigate = useNavigate();
  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        const response = await carsAPI.getAll();
        setCars(response.data || response.cars || []);
      } catch (err) {
        console.error('Error fetching cars:', err);
        setError('Failed to load cars');
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const handleSearch = async () => {
    if (!pickupLocation.trim()) return;
    setSearchQuery(pickupLocation.trim());
    setLoading(true);
    try {
      const response = await carsAPI.search({ location: pickupLocation.trim() });
      setCars(response.data || response.cars || []);
    } catch (err) {
      console.error('Error searching cars:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setPickupLocation('');
    setLoading(true);
    carsAPI.getAll()
      .then(response => {
        setCars(response.data || response.cars || []);
      })
      .catch(err => console.error('Error loading cars:', err))
      .finally(() => setLoading(false));
  };

  // Sort the cars from API
  const sortedCars = useMemo(() => {
    const carsList = [...cars];
    switch (sortBy) {
      case 'price-low':
        return carsList.sort((a, b) => a.price - b.price);
      case 'price-high':
        return carsList.sort((a, b) => b.price - a.price);
      case 'rating':
        return carsList.sort((a, b) => b.rating - a.rating);
      default:
        return carsList;
    }
  }, [sortBy, cars]);

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="https://images.unsplash.com/photo-1449965408869-ebd3fee7efce?w=1920&q=60" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full text-white/90 text-xs sm:text-sm font-medium mb-5">
              <Car size={15} />
              Trusted Rental Partners
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Rent Your Perfect <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Ride</span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto mb-10">
              Choose from thousands of vehicles at the best prices from top rental companies.
            </p>
          </motion.div>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-2xl max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative lg:col-span-2">
                <MapPin size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Pickup location or airport"
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                />
              </div>
              <div className="relative">
                <Calendar size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="w-full pl-11 pr-3 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white font-semibold text-sm rounded-xl shadow-lg transition-all cursor-pointer border-none active:scale-[0.97]"
              >
                <Search size={18} />
                Search Cars
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: <Shield size={20} />, title: 'Full Insurance', desc: 'Comprehensive coverage included' },
            { icon: <Clock size={20} />, title: 'Free Cancellation', desc: 'Cancel up to 48 hours before' },
            { icon: <Award size={20} />, title: 'Best Price Guarantee', desc: 'We match any lower price' },
          ].map((feature, i) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">{feature.icon}</div>
              <div>
                <p className="font-bold text-gray-900 text-sm">{feature.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Car Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              {searchQuery ? `Cars in ${searchQuery.replace(/\b\w/g, (c) => c.toUpperCase())}` : 'Available Cars'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {searchQuery
                ? `${sortedCars.length} car${sortedCars.length !== 1 ? 's' : ''} found`
                : 'Choose from our top-rated fleet'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all cursor-pointer border-none"
              >
                <X size={14} />
                Clear
              </button>
            )}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm bg-white border border-gray-200 rounded-xl px-4 py-2.5 outline-none cursor-pointer text-gray-600 font-medium shadow-sm"
            >
              <option value="recommended">Sort by: Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating: Highest</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {loading ? (
            <div className="col-span-full flex items-center justify-center py-20">
              <Loader2 className="animate-spin text-gray-800" size={40} />
              <span className="ml-3 text-gray-500">Loading cars...</span>
            </div>
          ) : error ? (
            <div className="col-span-full flex items-center justify-center py-20">
              <p className="text-red-500">{error}</p>
            </div>
          ) : sortedCars.length === 0 ? (
            <div className="col-span-full flex items-center justify-center py-20">
              <p className="text-gray-500">No cars found</p>
            </div>
          ) : (
            sortedCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-500/8 transition-all duration-300 group"
              >
                <div className="relative h-44 sm:h-48 overflow-hidden bg-gray-100">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {car.tag && (
                    <div className="absolute top-3 left-3 bg-gray-900 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg">
                      {car.tag}
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-sm text-gray-800">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    {car.rating}
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <p className="text-[11px] text-blue-600 font-semibold uppercase tracking-wider">{car.category}</p>
                      <h3 className="font-bold text-gray-900 text-base sm:text-lg mt-0.5">{car.name}</h3>
                    </div>
                    <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">{car.provider}</span>
                  </div>
                  <div className="flex items-center gap-3 my-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Users size={13} />{car.seats} seats</span>
                    <span className="flex items-center gap-1"><Settings size={13} />{car.transmission}</span>
                    <span className="flex items-center gap-1"><Fuel size={13} />{car.fuel}</span>
                  </div>
                  <div className="flex items-end justify-between pt-3 border-t border-gray-100">
                    <div>
                      <p className="text-[11px] text-gray-400">From</p>
                      <p className="text-xl sm:text-2xl font-extrabold text-gray-900">${car.price}<span className="text-xs font-medium text-gray-400">/day</span></p>
                    </div>
                    <button
                      onClick={() => {
                        const params = new URLSearchParams({ car: JSON.stringify(car) });
                        navigate(`/booking/${car.id}?${params.toString()}`);
                      }}
                      className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white text-xs font-semibold rounded-xl transition-all cursor-pointer border-none shadow-md active:scale-95"
                    >
                      Rent Now <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CarRentals;
