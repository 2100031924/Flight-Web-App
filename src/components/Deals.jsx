import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag, ArrowRight, Loader2 } from 'lucide-react';
import { dealsAPI } from '../services/api';

function Deals() {
  const navigate = useNavigate();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const response = await dealsAPI.getAll();
        setDeals(response.data || response.deals || []);
      } catch (err) {
        console.error('Error fetching deals:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-xs sm:text-sm font-semibold mb-4 border border-amber-100">
            <Tag size={14} />
            Limited Time Offers
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Top Flight Deals
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-lg mx-auto leading-relaxed">
            Grab these exclusive deals before they expire. Save big on your next flight!
          </p>
        </motion.div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-blue-600" size={32} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {deals.map((deal, index) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/8 transition-all duration-300"
              >
                <div className="relative h-40 sm:h-44 lg:h-48 overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.to}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg">
                    {deal.discount}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm sm:text-base leading-tight">{deal.from} → {deal.to}</p>
                    <p className="text-white/70 text-[11px] sm:text-xs mt-0.5">{deal.airline}</p>
                  </div>
                </div>
                <div className="p-3.5 sm:p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] sm:text-xs text-gray-400 font-medium">Starting from</p>
                    <p className="text-xl sm:text-2xl font-extrabold text-blue-700 leading-tight">${deal.price}</p>
                  </div>
                  <button
                    onClick={() => navigate(`/deal-booking/${deal.id}`)}
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-50 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer border-none group/btn"
                  >
                    <ArrowRight size={16} className="text-blue-600 group-hover/btn:text-white transition-colors" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Deals;
