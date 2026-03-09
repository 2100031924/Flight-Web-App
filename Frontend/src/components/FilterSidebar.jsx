import { useState } from 'react';
import { DollarSign, GitBranch, Building2, Clock } from 'lucide-react';

const defaultAirlines = ['Delta Air Lines', 'United Airlines', 'American Airlines', 'JetBlue Airways', 'Southwest Airlines', 'Spirit Airlines', 'Alaska Airlines'];

function FilterSidebar({ filters, setFilters, availableAirlines }) {
  const [priceValue, setPriceValue] = useState(filters.maxPrice);

  const airlines = availableAirlines && availableAirlines.length > 0 ? availableAirlines : defaultAirlines;
  const stopOptions = ['Non-stop', '1 Stop', '2+ Stops'];
  const timeSlots = ['Morning', 'Afternoon', 'Evening', 'Night'];
  const timeLabels = {
    Morning: '5AM – 12PM',
    Afternoon: '12PM – 5PM',
    Evening: '5PM – 9PM',
    Night: '9PM – 5AM',
  };

  const toggleFilter = (key, value) => {
    setFilters((prev) => {
      const arr = prev[key];
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  };

  const handlePriceChange = (e) => {
    const val = parseInt(e.target.value);
    setPriceValue(val);
    setFilters((prev) => ({ ...prev, maxPrice: val }));
  };

  const clearAll = () => {
    setPriceValue(500);
    setFilters({ maxPrice: 500, stops: [], airlines: [], departure: [] });
  };

  const sectionTitle = (icon, text) => (
    <div className="flex items-center gap-2.5 mb-3">
      <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <span className="text-sm font-bold text-gray-800">{text}</span>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gray-50/50">
        <h3 className="text-base font-bold text-gray-900">Filters</h3>
        <button onClick={clearAll} className="text-xs text-blue-600 hover:text-blue-700 font-semibold cursor-pointer bg-transparent border-none hover:underline">
          Clear All
        </button>
      </div>

      <div className="p-5 space-y-6">
        {/* Price Range */}
        <div>
          {sectionTitle(<DollarSign size={14} className="text-blue-600" />, 'Price Range')}
          <input
            type="range"
            min="50"
            max="500"
            value={priceValue}
            onChange={handlePriceChange}
            className="w-full h-1.5 bg-blue-100 rounded-full appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-400 font-medium">$50</span>
            <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">${priceValue}</span>
            <span className="text-xs text-gray-400 font-medium">$500</span>
          </div>
        </div>

        <div className="h-px bg-gray-100" />

        {/* Stops */}
        <div>
          {sectionTitle(<GitBranch size={14} className="text-blue-600" />, 'Stops')}
          <div className="space-y-2.5">
            {stopOptions.map((stop) => (
              <label key={stop} className="flex items-center gap-3 cursor-pointer group py-0.5">
                <input
                  type="checkbox"
                  checked={filters.stops.includes(stop)}
                  onChange={() => toggleFilter('stops', stop)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 accent-blue-600 cursor-pointer"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{stop}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-100" />

        {/* Airlines */}
        <div>
          {sectionTitle(<Building2 size={14} className="text-blue-600" />, 'Airlines')}
          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
            {airlines.map((airline) => (
              <label key={airline} className="flex items-center gap-3 cursor-pointer group py-0.5">
                <input
                  type="checkbox"
                  checked={filters.airlines.includes(airline)}
                  onChange={() => toggleFilter('airlines', airline)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 accent-blue-600 cursor-pointer shrink-0"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors truncate">{airline}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-100" />

        {/* Departure Time */}
        <div>
          {sectionTitle(<Clock size={14} className="text-blue-600" />, 'Departure Time')}
          <div className="grid grid-cols-2 gap-2">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                onClick={() => toggleFilter('departure', slot)}
                className={`px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer border text-center ${
                  filters.departure.includes(slot)
                    ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm'
                    : 'bg-gray-50 border-gray-150 text-gray-500 hover:border-gray-300 hover:bg-gray-100'
                }`}
              >
                <div className="font-semibold">{slot}</div>
                <div className="text-[10px] opacity-70 mt-0.5">{timeLabels[slot]}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterSidebar;
