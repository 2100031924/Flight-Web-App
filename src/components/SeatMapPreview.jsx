import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plane, User, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Info } from 'lucide-react';

// Seat types and their characteristics
const seatTypes = {
  available: { label: 'Available', color: 'bg-gray-100 border-gray-200 hover:border-blue-400', price: 0 },
  occupied: { label: 'Occupied', color: 'bg-gray-300 border-gray-300 cursor-not-allowed', price: null },
  selected: { label: 'Selected', color: 'bg-blue-500 border-blue-600 text-white', price: 0 },
  premium: { label: 'Premium', color: 'bg-amber-100 border-amber-300 hover:border-amber-500', price: 50 },
  exit: { label: 'Exit Row', color: 'bg-green-100 border-green-300 hover:border-green-500', price: 35 },
  extraLegroom: { label: 'Extra Legroom', color: 'bg-purple-100 border-purple-300 hover:border-purple-500', price: 25 },
};

// Aircraft configurations
const aircraftConfigs = {
  'Boeing 737': { rows: 30, seatsPerRow: 6, layout: '3-3', aisles: 1 },
  'Boeing 777': { rows: 40, seatsPerRow: 10, layout: '3-4-3', aisles: 2 },
  'Boeing 787': { rows: 32, seatsPerRow: 9, layout: '3-3-3', aisles: 2 },
  'Airbus A320': { rows: 28, seatsPerRow: 6, layout: '3-3', aisles: 1 },
  'Airbus A321': { rows: 32, seatsPerRow: 6, layout: '3-3', aisles: 1 },
  'Airbus A380': { rows: 50, seatsPerRow: 10, layout: '2-4-4-2', aisles: 3 },
};

function generateSeatMap(aircraft = 'Boeing 737') {
  const config = aircraftConfigs[aircraft] || aircraftConfigs['Boeing 737'];
  const seats = [];
  const seatLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, config.seatsPerRow);

  for (let row = 1; row <= config.rows; row++) {
    for (let i = 0; i < config.seatsPerRow; i++) {
      const seatLetter = seatLetters[i];
      let type = 'available';
      let seatPrice = 0;

      // Mark some seats as occupied randomly
      if (Math.random() < 0.3) {
        type = 'occupied';
      }
      // Exit rows (typically rows 10-11, 20-21)
      else if (row === 10 || row === 11 || row === 20 || row === 21) {
        type = 'exit';
        seatPrice = seatTypes.exit.price;
      }
      // Premium seats (first 5 rows)
      else if (row <= 5) {
        type = 'premium';
        seatPrice = seatTypes.premium.price;
      }
      // Extra legroom (rows near exit)
      else if (row === 12 || row === 19) {
        type = 'extraLegroom';
        seatPrice = seatTypes.extraLegroom.price;
      }

      seats.push({
        id: `${row}${seatLetter}`,
        row,
        seat: seatLetter,
        type,
        price: seatPrice,
        isWindow: i === 0 || i === config.seatsPerRow - 1,
        isMiddle: i > 0 && i < config.seatsPerRow - 1,
        isAisle: (config.seatsPerRow === 6 && (i === 2 || i === 3)) ||
                 (config.seatsPerRow === 9 && (i === 2 || i === 3 || i === 5 || i === 6)) ||
                 (config.seatsPerRow === 10 && (i === 2 || i === 3 || i === 6 || i === 7)),
      });
    }
  }

  return { seats, config, seatLetters };
}

function Seat({ seat, onSelect, selectedSeats }) {
  const isSelected = selectedSeats.includes(seat.id);
  const type = seat.type === 'selected' || isSelected ? 'selected' : seat.type;
  const styles = seatTypes[type];

  const handleClick = () => {
    if (seat.type !== 'occupied') {
      onSelect(seat);
    }
  };

  return (
    <motion.button
      whileHover={seat.type !== 'occupied' ? { scale: 1.1 } : {}}
      whileTap={seat.type !== 'occupied' ? { scale: 0.9 } : {}}
      onClick={handleClick}
      disabled={seat.type === 'occupied'}
      className={`
        relative w-8 h-8 sm:w-9 sm:h-9 rounded-md border-2 flex items-center justify-center text-[10px] font-medium transition-all
        ${styles.color}
        ${seat.isWindow ? 'rounded-br-lg' : ''}
      `}
      title={`${seat.id} - ${seatTypes[type].label}${seat.price > 0 ? ` ($${seat.price})` : ''}`}
    >
      {seat.isWindow && <div className="absolute right-0 top-0 w-1 h-1 bg-gray-300 rounded-full" />}
      {seat.id}
    </motion.button>
  );
}

function SeatMapPreview({ isOpen, onClose, flight, onSeatSelect }) {
  const [aircraft, setAircraft] = useState('Boeing 737');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [zoom, setZoom] = useState(1);
  const [showLegend, setShowLegend] = useState(true);
  const [seatData, setSeatData] = useState(() => generateSeatMap(aircraft));

  const handleSeatSelect = (seat) => {
    if (selectedSeats.includes(seat.id)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat.id));
    } else if (selectedSeats.length < 5) {
      setSelectedSeats([...selectedSeats, seat.id]);
    }
  };

  const handleConfirm = () => {
    onSeatSelect(selectedSeats);
    onClose();
  };

  const regenerateSeatMap = (newAircraft) => {
    setAircraft(newAircraft);
    setSeatData(generateSeatMap(newAircraft));
    setSelectedSeats([]);
  };

  const totalPrice = selectedSeats.reduce((sum, seatId) => {
    const seat = seatData.seats.find((s) => s.id === seatId);
    return sum + (seat?.price || 0);
  }, 0);

  // Group seats by rows for rendering
  const seatsByRow = seatData.seats.reduce((acc, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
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
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-4 sm:px-6 py-4 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Plane size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Select Your Seats</h3>
                    <p className="text-sm text-gray-500">{flight?.airline || 'Economy Class'} • {aircraft}</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Aircraft Selector */}
              <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2">
                {Object.keys(aircraftConfigs).map((plane) => (
                  <button
                    key={plane}
                    onClick={() => regenerateSeatMap(plane)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                      aircraft === plane
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {plane}
                  </button>
                ))}
              </div>
            </div>

            {/* Legend */}
            {showLegend && (
              <div className="px-4 sm:px-6 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    {Object.entries(seatTypes).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-1.5">
                        <div className={`w-5 h-5 rounded ${value.color}`} />
                        <span className="text-xs text-gray-600">{value.label}</span>
                        {value.price > 0 && (
                          <span className="text-xs text-green-600 font-medium">+${value.price}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowLegend(false)}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    Hide
                  </button>
                </div>
              </div>
            )}

            {/* Seat Map */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-gray-50">
              <div className="flex justify-center mb-4">
                <div className="bg-gray-200 px-16 py-2 rounded-t-xl text-xs font-medium text-gray-600">
                  FRONT OF AIRCRAFT
                </div>
              </div>

              <div
                className="flex justify-center"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
              >
                <div className="inline-flex flex-col gap-1">
                  {Object.entries(seatsByRow).map(([row, rowSeats]) => (
                    <div key={row} className="flex items-center gap-1">
                      <span className="w-6 text-xs font-medium text-gray-400 text-right">{row}</span>
                      <div className="flex gap-1">
                        {rowSeats.map((seat) => (
                          <Seat
                            key={seat.id}
                            seat={seat}
                            onSelect={handleSeatSelect}
                            selectedSeats={selectedSeats}
                          />
                        ))}
                      </div>
                      <span className="w-6 text-xs font-medium text-gray-400">{row}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Zoom Controls */}
              <div className="flex justify-center gap-2 mt-4">
                <button
                  onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
                  className="p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50"
                >
                  <ZoomOut size={16} className="text-gray-600" />
                </button>
                <span className="px-3 py-1 bg-white rounded-lg text-xs font-medium text-gray-600">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}
                  className="p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50"
                >
                  <ZoomIn size={16} className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Selection Summary */}
            {selectedSeats.length > 0 && (
              <div className="px-4 sm:px-6 py-4 bg-blue-50 border-t border-blue-100">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">Selected Seats</p>
                    <p className="text-sm text-gray-500">{selectedSeats.join(', ')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-blue-600">${totalPrice}</p>
                    <p className="text-xs text-gray-500">additional</p>
                  </div>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-4 flex gap-3">
              <button
                onClick={() => setShowLegend(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <Info size={16} />
                Legend
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={selectedSeats.length === 0}
                className="flex-1 py-2.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Selection ({selectedSeats.length})
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SeatMapPreview;
