import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag, ArrowRight, Clock, Plane, Percent } from 'lucide-react';
import allDeals from '../data/deals';

function DealsPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full text-white text-xs sm:text-sm font-semibold mb-5">
              <Percent size={15} />
              Exclusive Limited Offers
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Flight Deals & <span className="underline decoration-wavy decoration-yellow-300 underline-offset-8">Discounts</span>
            </h1>
            <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto">
              Save up to 50% on domestic and international flights. Book before these deals expire!
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-10">
            {[
              { value: '50%', label: 'Max Savings' },
              { value: '200+', label: 'Active Deals' },
              { value: '24/7', label: 'New Deals Added' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="text-xs text-white/60 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Today's Best Deals</h2>
            <p className="text-sm text-gray-500 mt-1">Grab them before they're gone!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {allDeals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-orange-500/8 transition-all duration-300"
            >
              <div className="relative h-40 sm:h-44 overflow-hidden">
                <img src={deal.image} alt={deal.to} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg animate-pulse">
                  {deal.discount}
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white font-bold text-sm sm:text-base leading-tight flex items-center gap-1.5">
                    {deal.from} <Plane size={13} className="text-amber-400" /> {deal.to}
                  </p>
                  <p className="text-white/70 text-[11px] mt-0.5">{deal.airline}</p>
                </div>
              </div>
              <div className="p-3.5 sm:p-4">
                <div className="flex items-center gap-1.5 text-xs text-orange-600 font-medium mb-2">
                  <Clock size={12} />
                  {deal.expires}
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[11px] text-gray-400 line-through">${deal.original}</p>
                    <p className="text-xl sm:text-2xl font-extrabold text-blue-700">${deal.price}</p>
                  </div>
                  <button
                    onClick={() => navigate(`/deal-booking/${deal.id}`)}
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-orange-50 hover:bg-orange-500 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer border-none group/btn"
                  >
                    <ArrowRight size={16} className="text-orange-500 group-hover/btn:text-white transition-colors" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DealsPage;
