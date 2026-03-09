import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Plus, Trash2, Check, Plane, TrendingDown, TrendingUp, Mail, Smartphone, AlertTriangle } from 'lucide-react';
import { useSearch } from '../context/SearchContext';

function PriceAlertModal({ isOpen, onClose, flight }) {
  const { addPriceAlert } = useSearch();
  const [email, setEmail] = useState('');
  const [targetPrice, setTargetPrice] = useState(flight?.price || '');
  const [alertType, setAlertType] = useState('price-drop');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    addPriceAlert({
      from: flight?.from || 'Any',
      to: flight?.to || 'Any',
      targetPrice: parseInt(targetPrice),
      currentPrice: flight?.price || 0,
      alertType,
      email,
    });

    setSuccess(true);
    setLoading(false);

    setTimeout(() => {
      onClose();
      setSuccess(false);
    }, 2000);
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
            className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bell size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Set Price Alert</h3>
                  <p className="text-green-100 text-xs">Get notified when prices drop</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl">
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={32} className="text-green-600" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Alert Created!</h4>
                  <p className="text-sm text-gray-500">We'll notify you when prices drop.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Flight Info */}
                  {flight && (
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{flight.from} → {flight.to}</p>
                          <p className="text-sm text-gray-500">{flight.airline}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-green-600">${flight.price}</p>
                          <p className="text-xs text-gray-400">Current price</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Alert Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Alert Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'price-drop', label: 'Price Drop', icon: <TrendingDown size={16} /> },
                        { id: 'any-change', label: 'Any Change', icon: <Bell size={16} /> },
                      ].map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setAlertType(type.id)}
                          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                            alertType === type.id
                              ? 'border-green-500 bg-green-50 text-green-700'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {type.icon}
                          <span className="text-sm font-medium">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Target Price */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Target Price</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                      <input
                        type="number"
                        value={targetPrice}
                        onChange={(e) => setTargetPrice(e.target.value)}
                        placeholder="Enter target price"
                        className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-green-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Notification Method */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notify Me Via</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
                        <input type="checkbox" className="w-4 h-4 text-green-600 rounded" />
                        <Mail size={16} className="text-gray-400" />
                        <span className="text-sm text-gray-700">Email</span>
                      </label>
                      <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
                        <input type="checkbox" className="w-4 h-4 text-green-600 rounded" defaultChecked />
                        <Smartphone size={16} className="text-gray-400" />
                        <span className="text-sm text-gray-700">Push Notification</span>
                      </label>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading || !targetPrice}
                    className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Bell size={16} />
                        Create Alert
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Price Alert Badge for Flight Cards
export function PriceAlertBadge({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg text-xs font-medium text-green-700 hover:bg-green-100 transition-colors"
    >
      <Bell size={12} />
      Get Alert
    </button>
  );
}

// Active Alerts List Component
function ActiveAlertsList() {
  const { priceAlerts, removePriceAlert } = useSearch();

  if (priceAlerts.length === 0) {
    return (
      <div className="text-center py-8">
        <Bell size={48} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-500">No active price alerts</p>
        <p className="text-sm text-gray-400">Set an alert on any flight to get notified</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {priceAlerts.map((alert) => (
        <div key={alert.id} className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Plane size={14} className="text-gray-400" />
                <span className="font-medium text-gray-900">{alert.from} → {alert.to}</span>
              </div>
              <div className="flex items-center gap-4 mt-2 text-sm">
                <span className="text-gray-500">
                  Current: <span className="font-semibold text-gray-900">${alert.currentPrice}</span>
                </span>
                <span className="text-gray-500">
                  Target: <span className="font-semibold text-green-600">${alert.targetPrice}</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => removePriceAlert(alert.id)}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Trash2 size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PriceAlertModal;
