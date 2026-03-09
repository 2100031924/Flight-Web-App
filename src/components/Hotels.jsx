import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hotel, MapPin, Star, Search, Calendar, Users, Wifi, Car, Utensils, Dumbbell, ArrowRight, X, Loader2 } from 'lucide-react';
import { hotelsAPI } from '../services/api';

const amenityIcons = {
  wifi: <Wifi size={14} />,
  restaurant: <Utensils size={14} />,
  gym: <Dumbbell size={14} />,
  parking: <Car size={14} />,
};

function Hotels() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [sortBy, setSortBy] = useState('recommended');
  const [searchQuery, setSearchQuery] = useState('');
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        const response = await hotelsAPI.getAll();
        setHotels(response.data || response.flights || []);
      } catch (err) {
        console.error('Error fetching hotels:', err);
        setError('Failed to load hotels');
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  const handleSearch = async () => {
    if (!destination.trim()) return;
    setSearchQuery(destination.trim());
    setLoading(true);
    try {
      const response = await hotelsAPI.search(destination.trim());
      setHotels(response.data || response.flights || []);
    } catch (err) {
      console.error('Error searching hotels:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setDestination('');
    setLoading(true);
    hotelsAPI.getAll()
      .then(response => {
        setHotels(response.data || response.flights || []);
      })
      .catch(err => console.error('Error loading hotels:', err))
      .finally(() => setLoading(false));
  };

  // Sort the hotels from API
  const sortedHotels = useMemo(() => {
    const hotelsList = [...hotels];
    switch (sortBy) {
      case 'price-low':
        return hotelsList.sort((a, b) => a.price - b.price);
      case 'price-high':
        return hotelsList.sort((a, b) => b.price - a.price);
      case 'rating':
        return hotelsList.sort((a, b) => b.rating - a.rating);
      default:
        return hotelsList;
    }
  }, [sortBy, hotels]);

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=60" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full text-white/90 text-xs sm:text-sm font-medium mb-5">
              <Hotel size={15} />
              150,000+ Hotels Worldwide
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Find Your Perfect <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Hotel Stay</span>
            </h1>
            <p className="text-blue-200/80 text-sm sm:text-base max-w-xl mx-auto mb-10">
              Compare prices from top booking sites and find the best hotel deals instantly.
            </p>
          </motion.div>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-2xl max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative lg:col-span-2">
                <MapPin size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Where are you going?"
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                />
              </div>
              <div className="relative">
                <Calendar size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full pl-11 pr-3 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <div className="relative">
                <Calendar size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full pl-11 pr-3 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer border-none active:scale-[0.97]"
              >
                <Search size={18} />
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hotel Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              {searchQuery ? `Hotels in ${searchQuery.replace(/\b\w/g, (c) => c.toUpperCase())}` : 'Popular Hotels'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {searchQuery
                ? `${sortedHotels.length} hotel${sortedHotels.length !== 1 ? 's' : ''} found`
                : 'Handpicked stays across the world'}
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
              <Loader2 className="animate-spin text-blue-600" size={40} />
              <span className="ml-3 text-gray-500">Loading hotels...</span>
            </div>
          ) : error ? (
            <div className="col-span-full flex items-center justify-center py-20">
              <p className="text-red-500">{error}</p>
            </div>
          ) : sortedHotels.length === 0 ? (
            <div className="col-span-full flex items-center justify-center py-20">
              <p className="text-gray-500">No hotels found</p>
            </div>
          ) : (
            sortedHotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/8 transition-all duration-300 group"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {hotel.tag && (
                  <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg">
                    {hotel.tag}
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  {hotel.rating}
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-tight">{hotel.name}</h3>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1"><MapPin size={11} />{hotel.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 my-3">
                  {hotel.amenities.map((a) => (
                    <div key={a} className="w-7 h-7 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400 border border-gray-100" title={a}>
                      {amenityIcons[a]}
                    </div>
                  ))}
                  <span className="text-[11px] text-gray-400 ml-1">({hotel.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-end justify-between pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-[11px] text-gray-400">Starting from</p>
                    <p className="text-xl sm:text-2xl font-extrabold text-blue-700">${hotel.price}<span className="text-xs font-medium text-gray-400">/night</span></p>
                  </div>
                  <button
                    onClick={() => {
                      const params = new URLSearchParams({ hotel: JSON.stringify(hotel) });
                      navigate(`/hotel-booking/${hotel.id}?${params.toString()}`);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer border-none shadow-md shadow-blue-500/20 active:scale-95"
                  >
                    Book Now <ArrowRight size={14} />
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

export default Hotels;
