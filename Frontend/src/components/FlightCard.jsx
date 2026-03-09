import { useNavigate } from 'react-router-dom';
import { Plane, Clock, ArrowRight } from 'lucide-react';

function FlightCard({ flight }) {
  const navigate = useNavigate();
  const stopColor =
    flight.stops === 'Non-stop'
      ? 'text-emerald-700 bg-emerald-50 border-emerald-100'
      : flight.stops === '1 Stop'
      ? 'text-amber-700 bg-amber-50 border-amber-100'
      : 'text-red-700 bg-red-50 border-red-100';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:shadow-blue-500/8 hover:border-blue-200 transition-all duration-300 overflow-hidden group">
      <div className="p-4 sm:p-5 lg:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-5">
          {/* Airline Info */}
          <div className="flex items-center gap-3 lg:w-40 shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 overflow-hidden p-1.5 shrink-0">
              <img src={flight.logo} alt={flight.airline} className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 text-sm truncate">{flight.airline}</p>
              <p className="text-xs text-gray-400 mt-0.5">{flight.airlineCode}</p>
            </div>
          </div>

          {/* Flight Times */}
          <div className="flex-1 flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="text-center shrink-0">
              <p className="text-xl sm:text-2xl font-bold text-gray-900 leading-none">{flight.departureTime}</p>
              <p className="text-[11px] sm:text-xs text-gray-400 mt-1.5 font-medium">
                {flight.from.split('(')[1]?.replace(')', '')}
              </p>
            </div>

            <div className="flex-1 flex flex-col items-center px-2 sm:px-4 min-w-[100px]">
              <p className="text-[11px] sm:text-xs text-gray-400 mb-2 flex items-center gap-1 font-medium">
                <Clock size={11} />
                {flight.duration}
              </p>
              <div className="w-full flex items-center">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 rounded-full" />
                <div className="mx-1.5 p-1 bg-blue-50 rounded-full border border-blue-100">
                  <Plane size={12} className="text-blue-500" />
                </div>
                <div className="h-[2px] flex-1 bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 rounded-full" />
              </div>
              <span className={`text-[10px] sm:text-xs font-semibold mt-2 px-2.5 py-0.5 rounded-full border ${stopColor}`}>
                {flight.stops}
              </span>
            </div>

            <div className="text-center shrink-0">
              <p className="text-xl sm:text-2xl font-bold text-gray-900 leading-none">{flight.arrivalTime}</p>
              <p className="text-[11px] sm:text-xs text-gray-400 mt-1.5 font-medium">
                {flight.to.split('(')[1]?.replace(')', '')}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-16 bg-gray-100" />

          {/* Price & Select */}
          <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-3 lg:w-40 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-gray-100">
            <div className="lg:text-right">
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-700 leading-none">${flight.price}</p>
              <p className="text-[11px] text-gray-400 mt-1">per person</p>
            </div>
            <button
              onClick={() => {
                const params = new URLSearchParams({ flight: JSON.stringify(flight) });
                navigate(`/flight-booking/${flight.id}?${params.toString()}`);
              }}
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl transition-all duration-200 shadow-md shadow-blue-500/20 group-hover:shadow-lg group-hover:shadow-blue-500/30 cursor-pointer border-none flex items-center gap-2 text-xs sm:text-sm active:scale-95"
            >
              Select
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlightCard;
