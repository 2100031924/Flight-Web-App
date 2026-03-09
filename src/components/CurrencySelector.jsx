import { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

function CurrencySelector({ showLabel = true }) {
  const { currency, setCurrency, currencies } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        <Globe size={15} className="text-gray-500" />
        <span className="text-sm font-semibold text-gray-700">{currency}</span>
        <ChevronDown size={12} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-20 min-w-[180px]"
          >
            {Object.entries(currencies).map(([code, data]) => (
              <button
                key={code}
                onClick={() => {
                  setCurrency(code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 transition-colors ${
                  currency === code ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{code === 'USD' ? '$' : code === 'EUR' ? '€' : code === 'GBP' ? '£' : code === 'INR' ? '₹' : code === 'AUD' ? 'A$' : 'C$'}</span>
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900">{data.name}</p>
                    <p className="text-xs text-gray-400">{code}</p>
                  </div>
                </div>
                {currency === code && <Check size={16} className="text-blue-600" />}
              </button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}

export default CurrencySelector;
