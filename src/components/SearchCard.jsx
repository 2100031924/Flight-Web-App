import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, Calendar, Users, ChevronDown, Search, ArrowRightLeft } from 'lucide-react';

function SearchCard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [tripType, setTripType] = useState('roundtrip');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('1 Adult');
  const [cabin, setCabin] = useState('Economy');

  // Read URL parameters on mount
  useEffect(() => {
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');
    const search = searchParams.get('search');

    if (fromParam) setFrom(fromParam);
    if (toParam) setTo(toParam);
    if (search === 'true' && toParam) {
      // Auto-trigger search after a short delay
      setTimeout(() => {
        const params = new URLSearchParams();
        if (toParam) params.set('to', toParam);
        navigate(`/results?${params.toString()}`);
      }, 500);
    }
  }, [searchParams, navigate]);

  const tripTypes = [
    { value: 'roundtrip', label: 'Round Trip' },
    { value: 'oneway', label: 'One Way' },
    { value: 'multicity', label: 'Multi City' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    if (departDate) params.set('depart', departDate);
    if (returnDate && tripType === 'roundtrip') params.set('return', returnDate);
    params.set('passengers', passengers);
    params.set('cabin', cabin);
    params.set('tripType', tripType);
    navigate(`/results?${params.toString()}`);
  };

  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };

  const inputBase = 'w-full pl-11 sm:pl-12 pr-4 py-3.5 sm:py-4 bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl text-white placeholder-blue-200/70 text-sm sm:text-base outline-none focus:border-amber-400/80 focus:bg-white/15 focus:ring-2 focus:ring-amber-400/20 transition-all duration-200';
  const selectBase = 'w-full pl-11 sm:pl-12 pr-10 py-3.5 sm:py-4 bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl text-white text-sm sm:text-base outline-none focus:border-amber-400/80 focus:bg-white/15 focus:ring-2 focus:ring-amber-400/20 transition-all duration-200 appearance-none cursor-pointer';
  const iconClass = 'absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-blue-300/80';

  return (
    <div className="bg-white/8 backdrop-blur-2xl border border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8 shadow-2xl shadow-black/20 max-w-5xl mx-auto">
      {/* Trip Type Tabs */}
      <div className="flex gap-1 bg-white/10 rounded-xl sm:rounded-2xl p-1 mb-5 sm:mb-7 w-fit">
        {tripTypes.map((type) => (
          <button
            key={type.value}
            onClick={() => setTripType(type.value)}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border-none ${
              tripType === type.value
                ? 'bg-white text-blue-700 shadow-lg shadow-black/10'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSearch}>
        {/* From / To Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4 relative">
          <div className="relative">
            <MapPin size={17} className={iconClass} />
            <input
              type="text"
              placeholder="From — City or Airport"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className={inputBase}
            />
          </div>

          {/* Swap Button */}
          <button
            type="button"
            onClick={swapLocations}
            className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-amber-400 hover:bg-amber-500 rounded-full items-center justify-center shadow-lg shadow-amber-500/30 transition-all duration-200 cursor-pointer border-2 border-white/20 hover:scale-110 active:scale-95"
          >
            <ArrowRightLeft size={14} className="text-blue-900" />
          </button>

          <div className="relative">
            <MapPin size={17} className={iconClass} />
            <input
              type="text"
              placeholder="To — City or Airport"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className={inputBase}
            />
          </div>
        </div>

        {/* Date / Passengers / Cabin Row */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${tripType === 'roundtrip' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-3 sm:gap-4 mb-5 sm:mb-7`}>
          <div className="relative">
            <Calendar size={17} className={iconClass} />
            <input
              type="date"
              value={departDate}
              onChange={(e) => setDepartDate(e.target.value)}
              className={`${inputBase} [color-scheme:dark]`}
            />
          </div>

          {tripType === 'roundtrip' && (
            <div className="relative">
              <Calendar size={17} className={iconClass} />
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className={`${inputBase} [color-scheme:dark]`}
              />
            </div>
          )}

          <div className="relative">
            <Users size={17} className={iconClass} />
            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className={selectBase}
            >
              <option className="text-gray-900 bg-white">1 Adult</option>
              <option className="text-gray-900 bg-white">2 Adults</option>
              <option className="text-gray-900 bg-white">2 Adults, 1 Child</option>
              <option className="text-gray-900 bg-white">2 Adults, 2 Children</option>
              <option className="text-gray-900 bg-white">1 Adult, 1 Infant</option>
            </select>
            <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-300/70 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={cabin}
              onChange={(e) => setCabin(e.target.value)}
              className={`${selectBase} pl-4 sm:pl-5`}
            >
              <option className="text-gray-900 bg-white">Economy</option>
              <option className="text-gray-900 bg-white">Premium Economy</option>
              <option className="text-gray-900 bg-white">Business</option>
              <option className="text-gray-900 bg-white">First Class</option>
            </select>
            <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-300/70 pointer-events-none" />
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="w-full sm:w-auto px-10 sm:px-14 py-3.5 sm:py-4 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-blue-900 font-bold text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 cursor-pointer border-none flex items-center justify-center gap-2.5 mx-auto active:scale-[0.97]"
        >
          <Search size={20} />
          Search Flights
        </button>
      </form>
    </div>
  );
}

export default SearchCard;
