import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Suitcase, Briefcase, ShoppingBag, Info, Check, ExternalLink, Plane as PlaneIcon, Scale } from 'lucide-react';

const baggagePolicies = {
  'Delta Air Lines': {
    cabin: { bags: 1, weight: '10 kg (22 lbs)', dimensions: '22 x 14 x 9 in' },
    checked: { bags: 2, weight: '23 kg (50 lbs)', dimensions: '62 linear in' },
    additional: { fee: '$60 for 2nd bag', weight: '32 kg (70 lbs)', maxWeight: '32 kg' },
    restrictions: ['No oversize/overweight fees for Main Cabin', 'Excess baggage charged $200+', 'Sports equipment available'],
  },
  'United Airlines': {
    cabin: { bags: 1, weight: '10 kg (22 lbs)', dimensions: '22 x 14 x 9 in' },
    checked: { bags: 2, weight: '23 kg (50 lbs)', dimensions: '62 linear in' },
    additional: { fee: '$75 for 2nd bag', weight: '32 kg (70 lbs)', maxWeight: '32 kg' },
    restrictions: ['Basic Economy: Carry-on not included', 'Matress bags free for golf clubs', 'Musical instruments allowed'],
  },
  'American Airlines': {
    cabin: { bags: 1, weight: '10 kg (22 lbs)', dimensions: '22 x 14 x 9 in' },
    checked: { bags: 2, weight: '23 kg (50 lbs)', dimensions: '62 linear in' },
    additional: { fee: '$75 for 2nd bag', weight: '32 kg (70 lbs)', maxWeight: '32 kg' },
    restrictions: ['Premium Economy: 2 checked bags free', 'Military personnel get extra allowance', 'Pet carriers count as carry-on'],
  },
  'JetBlue Airways': {
    cabin: { bags: 1, weight: '10 kg (22 lbs)', dimensions: '22 x 14 x 9 in' },
    checked: { bags: 0, weight: '23 kg (50 lbs)', dimensions: '62 linear in' },
    additional: { fee: '$65 for 1st, $100 for 2nd', weight: '32 kg (70 lbs)', maxWeight: '32 kg' },
    restrictions: ['Even More Space: 1 carry-on + 1 personal item', 'First checked bag: $65', 'Oversize fee: $150+'],
  },
  'Southwest Airlines': {
    cabin: { bags: 1, weight: '10 kg (22 lbs)', dimensions: '22 x 14 x 9 in' },
    checked: { bags: 2, weight: '23 kg (50 lbs)', dimensions: '62 linear in' },
    additional: { fee: 'Free (first 2 checked)', weight: '32 kg (70 lbs)', maxWeight: '32 kg' },
    restrictions: ['2 FREE checked bags!', 'No change fees', 'Sports equipment included'],
  },
  'default': {
    cabin: { bags: 1, weight: '10 kg (22 lbs)', dimensions: '22 x 14 x 9 in' },
    checked: { bags: 2, weight: '23 kg (50 lbs)', dimensions: '62 linear in' },
    additional: { fee: '$60-100', weight: '32 kg (70 lbs)', maxWeight: '32 kg' },
    restrictions: ['Policies vary by airline', 'Check specific airline for details', 'Additional fees may apply'],
  },
};

function BaggageInfo({ isOpen, onClose, airline, flight }) {
  const [activeTab, setActiveTab] = useState('cabin');

  const policy = baggagePolicies[airline] || baggagePolicies['default'];

  const tabs = [
    { id: 'cabin', label: 'Cabin Baggage', icon: <Briefcase size={16} /> },
    { id: 'checked', label: 'Checked Baggage', icon: <Suitcase size={16} /> },
    { id: 'fees', label: 'Extra Baggage', icon: <ShoppingBag size={16} /> },
  ];

  const baggageTypes = {
    cabin: [
      { name: 'Carry-on Bag', included: true, icon: <Briefcase size={16} /> },
      { name: 'Personal Item', included: true, icon: <ShoppingBag size={16} /> },
      { name: 'Laptop', included: true, icon: <Info size={16} /> },
    ],
    checked: [
      { name: 'Checked Bag', included: policy.checked.bags > 0, icon: <Suitcase size={16} /> },
      { name: 'Overweight Fee', included: false, note: `${policy.additional.fee}` },
      { name: 'Oversize Fee', included: false, note: '$150+' },
    ],
    fees: [
      { name: '3rd Checked Bag', note: policy.additional.fee },
      { name: 'Overweight', note: policy.additional.fee || '$100' },
      { name: 'Oversize', note: '$150+' },
      { name: 'Sports Equipment', note: 'Varies' },
      { name: 'Musical Instruments', note: 'Often free' },
    ],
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
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Suitcase size={20} className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Baggage Information</h3>
                    <p className="text-sm text-gray-500">{airline || 'General Policy'}</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mt-4 bg-gray-100 p-1 rounded-xl">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.icon}
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              {/* Cabin Baggage */}
              {activeTab === 'cabin' && (
                <div className="space-y-4">
                  {/* Specifications */}
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Cabin Baggage Allowance</h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-white rounded-xl">
                        <Briefcase size={20} className="text-blue-600 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">Bags</p>
                        <p className="font-bold text-gray-900">{policy.cabin.bags}</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-xl">
                        <Scale size={20} className="text-green-600 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">Weight</p>
                        <p className="font-bold text-gray-900">{policy.cabin.weight}</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-xl">
                        <PlaneIcon size={20} className="text-purple-600 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">Size</p>
                        <p className="font-bold text-gray-900 text-xs">{policy.cabin.dimensions}</p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">What's Included</h4>
                    {baggageTypes.cabin.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            item.included ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                          }`}>
                            {item.icon}
                          </div>
                          <span className="font-medium text-gray-900">{item.name}</span>
                        </div>
                        {item.included ? (
                          <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                            <Check size={14} /> Included
                          </span>
                        ) : (
                          <span className="text-xs text-gray-500">{item.note}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Tips */}
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                    <h4 className="font-semibold text-blue-900 text-sm mb-2">Tips</h4>
                    <ul className="text-xs text-blue-800 space-y-1">
                      <li>• Gate-checked bags are free if overhead bins are full</li>
                      <li>• Personal item must fit under seat</li>
                      <li>• Liquids must be in 3.4oz containers</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Checked Baggage */}
              {activeTab === 'checked' && (
                <div className="space-y-4">
                  {/* Specifications */}
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Checked Baggage Allowance</h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-white rounded-xl">
                        <Suitcase size={20} className="text-blue-600 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">Bags</p>
                        <p className="font-bold text-gray-900">{policy.checked.bags}</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-xl">
                        <Scale size={20} className="text-green-600 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">Weight</p>
                        <p className="font-bold text-gray-900">{policy.checked.weight}</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-xl">
                        <PlaneIcon size={20} className="text-purple-600 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">Size</p>
                        <p className="font-bold text-gray-900 text-xs">{policy.checked.dimensions}</p>
                      </div>
                    </div>
                  </div>

                  {/* Weight Limits */}
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                    <h4 className="font-semibold text-amber-900 text-sm mb-2">Weight Limits</h4>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-amber-800">Standard</span>
                      <span className="font-bold text-amber-900">{policy.checked.weight}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-1">
                      <span className="text-amber-800">Maximum</span>
                      <span className="font-bold text-amber-900">{policy.additional.maxWeight}</span>
                    </div>
                    <p className="text-xs text-amber-700 mt-2">
                      Fees apply for bags exceeding {policy.checked.weight}
                    </p>
                  </div>

                  {/* Restrictions */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Restrictions</h4>
                    {policy.restrictions.map((rule, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-green-500 mt-0.5 shrink-0" />
                        <span>{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Extra Baggage */}
              {activeTab === 'fees' && (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Additional Baggage Fees</h4>
                    <div className="space-y-2">
                      {baggageTypes.fees.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl"
                        >
                          <span className="font-medium text-gray-900">{item.name}</span>
                          <span className="text-sm font-bold text-green-600">{item.note}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                    <h4 className="font-semibold text-red-900 text-sm mb-2">Prohibited Items</h4>
                    <ul className="text-xs text-red-800 space-y-1">
                      <li>• Lithium batteries (spare) over 100Wh</li>
                      <li>• Explosives and flammable items</li>
                      <li>• Sharp objects (must be in checked bag)</li>
                      <li>• Liquids over 3.4oz (in carry-on)</li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.open('https://www.faa.gov/programs/passengers/baggage', '_blank')}
                    className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-colors cursor-pointer border-none"
                  >
                    <ExternalLink size={16} />
                    View Full Policy
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-4">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Got It
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BaggageInfo;
