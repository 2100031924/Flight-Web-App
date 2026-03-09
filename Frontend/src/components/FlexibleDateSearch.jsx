import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Plane, ArrowRight } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

function FlexibleDateCalendar({ selectedDate, onDateSelect, from, to, onSearch }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { formatPrice } = useCurrency();

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const generateMockPrices = (date) => {
    // Generate realistic-looking prices based on date
    const basePrice = 150 + Math.random() * 200;
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;

    // Weekend surcharge
    let price = basePrice + (isWeekend ? 50 : 0);

    // Add some variation
    price += (Math.random() - 0.5) * 40;

    return Math.round(price);
  };

  const isDateSelected = (date) => {
    if (!date || !selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const isToday = (date) => {
    if (!date) return false;
    return date.toDateString() === new Date().toDateString();
  };

  const isPast = (date) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const formatMonth = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getDayName = (date) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const days = getDaysInMonth(currentMonth);
  const today = new Date();

  const navigateMonth = (direction) => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(currentMonth.getMonth() + direction);
    if (newDate >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      setCurrentMonth(newDate);
    }
  };

  const handleDateClick = (date) => {
    if (date && !isPast(date)) {
      onDateSelect(date);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
        <button
          onClick={() => navigateMonth(-1)}
          disabled={currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear()}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={18} className="text-gray-600" />
        </button>
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-blue-600" />
          <span className="font-semibold text-gray-900">{formatMonth(currentMonth)}</span>
        </div>
        <button
          onClick={() => navigateMonth(1)}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ChevronRight size={18} className="text-gray-600" />
        </button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 px-2 py-2 bg-gray-50">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-[10px] font-semibold text-gray-500 py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 p-2">
        {days.map((date, index) => {
          const price = date ? generateMockPrices(date) : null;
          const selected = isDateSelected(date);
          const todayClass = isToday(date);
          const pastClass = isPast(date);

          return (
            <motion.button
              key={index}
              onClick={() => handleDateClick(date)}
              disabled={!date || pastClass}
              className={`
                relative flex flex-col items-center justify-center p-2 rounded-xl transition-all min-h-[60px]
                ${!date ? 'invisible' : ''}
                ${selected ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : ''}
                ${todayClass && !selected ? 'ring-2 ring-blue-400 ring-offset-2' : ''}
                ${pastClass ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100 cursor-pointer'}
              `}
              whileTap={{ scale: 0.95 }}
            >
              <span className={`text-xs font-medium ${selected ? 'text-white' : 'text-gray-700'}`}>
                {date?.getDate()}
              </span>
              {price && !pastClass && (
                <span className={`text-[10px] font-bold mt-0.5 ${selected ? 'text-blue-100' : 'text-green-600'}`}>
                  {formatPrice(price)}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="px-4 pb-3 flex items-center justify-center gap-4 text-[10px] text-gray-500">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span>Best Price</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-blue-600" />
          <span>Selected</span>
        </div>
      </div>
    </div>
  );
}

function FlexibleDateSearch({ isOpen, onClose, from, to, onDateSelect, onSearch }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [tripType, setTripType] = useState('roundtrip');

  const handleSearch = () => {
    if (selectedDate) {
      onDateSelect(selectedDate);
      onSearch(selectedDate);
      onClose();
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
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
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between z-10">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Flexible Date Search</h3>
                <p className="text-sm text-gray-500">Find the cheapest flights</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <span className="text-gray-500 text-xl">&times;</span>
              </button>
            </div>

            {/* Route Info */}
            <div className="px-5 py-3 bg-blue-50 flex items-center justify-center gap-3">
              <span className="font-semibold text-gray-900">{from || 'Origin'}</span>
              <Plane size={16} className="text-blue-500 -rotate-45" />
              <span className="font-semibold text-gray-900">{to || 'Destination'}</span>
            </div>

            {/* Trip Type */}
            <div className="px-5 py-3 flex gap-2">
              {['roundtrip', 'oneway'].map((type) => (
                <button
                  key={type}
                  onClick={() => setTripType(type)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                    tripType === type
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {type === 'roundtrip' ? 'Round Trip' : 'One Way'}
                </button>
              ))}
            </div>

            {/* Calendar */}
            <div className="p-4">
              <FlexibleDateCalendar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
                from={from}
                to={to}
              />
            </div>

            {/* Selected Date Info */}
            {selectedDate && (
              <div className="px-5 pb-4">
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-sm font-semibold text-green-800">
                    Selected: {formatDate(selectedDate)}
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Prices shown are estimated and may vary
                  </p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-4 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSearch}
                disabled={!selectedDate}
                className="flex-1 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Search Flights
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FlexibleDateSearch;
