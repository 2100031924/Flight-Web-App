import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import {
  ArrowLeft, ArrowRight, Plane, Calendar, User, Users, Star,
  CheckCircle, Loader2, CreditCard, Tag, Luggage, Armchair, Utensils,
  Clock, MapPin, Shield, Lock,
} from 'lucide-react';
import allDeals from '../data/deals';

// Replace with your actual Stripe publishable key from https://dashboard.stripe.com/test/apikeys
// For production, use pk_live_...
const stripePromise = loadStripe('pk_test_51T8xnI2KiRj17582GqhZdvnWOq5CWfNt2kVFRvbMVQLBmgzTb5ffGrQjH5nKD9jtZtA118aT26ShWeMyvbFRuO5Q00hwUzXRd8');

function DealBookingForm({ deal }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [seatClass, setSeatClass] = useState('economy');
  const [extras, setExtras] = useState({ luggage: false, meal: false, priority: false });
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const classMultiplier = seatClass === 'business' ? 2.5 : seatClass === 'premium' ? 1.6 : 1;
  const ticketPrice = Math.round(deal.price * classMultiplier);
  const extrasTotal = (extras.luggage ? 35 : 0) + (extras.meal ? 18 : 0) + (extras.priority ? 12 : 0);
  const perPassenger = ticketPrice + extrasTotal;
  const total = perPassenger * passengers;

  const toggleExtra = (key) => setExtras((prev) => ({ ...prev, [key]: !prev[key] }));

  const seatClasses = [
    { key: 'economy', label: 'Economy', desc: 'Standard seat with carry-on', multiplier: 1 },
    { key: 'premium', label: 'Premium Economy', desc: 'Extra legroom & priority boarding', multiplier: 1.6 },
    { key: 'business', label: 'Business Class', desc: 'Lie-flat seat, lounge access & meals', multiplier: 2.5 },
  ];

  const extrasItems = [
    { key: 'luggage', label: 'Extra Checked Bag', price: 35, icon: <Luggage size={18} />, desc: '23kg checked luggage' },
    { key: 'meal', label: 'In-Flight Meal', price: 18, icon: <Utensils size={18} />, desc: 'Premium meal & drinks' },
    { key: 'priority', label: 'Priority Boarding', price: 12, icon: <Shield size={18} />, desc: 'Board first & fast-track security' },
  ];

  const canContinue = travelDate && firstName.trim() && lastName.trim() && email.trim() && phone.trim();

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => step === 1 ? navigate('/deals') : setStep(step - 1)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer"
          >
            <ArrowLeft size={16} />
            {step === 1 ? 'Back to Deals' : 'Back'}
          </button>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
          {['Flight Details', 'Payment', 'Confirmation'].map((label, i) => (
            <div key={label} className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > i + 1 ? <CheckCircle size={16} /> : i + 1}
                </div>
                <span className={`text-xs sm:text-sm font-medium hidden sm:inline ${step === i + 1 ? 'text-gray-900' : 'text-gray-400'}`}>{label}</span>
              </div>
              {i < 2 && <div className={`w-8 sm:w-16 h-0.5 ${step > i + 1 ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Flight Details */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Flight Card */}
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    <img src={deal.image} alt={deal.to} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg">
                      {deal.discount}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 text-white">
                        <div className="text-right">
                          <p className="text-lg sm:text-xl font-extrabold">{deal.from}</p>
                        </div>
                        <div className="flex-1 flex items-center justify-center gap-2">
                          <div className="h-px flex-1 bg-white/30" />
                          <Plane size={20} className="text-amber-400" />
                          <div className="h-px flex-1 bg-white/30" />
                        </div>
                        <div>
                          <p className="text-lg sm:text-xl font-extrabold">{deal.to}</p>
                        </div>
                      </div>
                      <p className="text-white/70 text-xs mt-1 text-center">{deal.airline}</p>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5"><Clock size={14} /> {deal.expires}</span>
                      <span className="flex items-center gap-1.5"><Tag size={14} /> {deal.airline}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 line-through">${deal.original}</p>
                      <p className="text-2xl font-extrabold text-orange-500">${deal.price}<span className="text-sm font-medium text-gray-400">/person</span></p>
                    </div>
                  </div>
                </div>

                {/* Passenger Info */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><User size={18} /> Passenger Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">First Name</label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="John"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Last Name</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Doe"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Travel Date & Passengers */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><Calendar size={18} /> Travel Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Travel Date</label>
                      <input
                        type="date"
                        value={travelDate}
                        min={today}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Passengers</label>
                      <div className="relative">
                        <Users size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                          value={passengers}
                          onChange={(e) => setPassengers(Number(e.target.value))}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all cursor-pointer appearance-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Seat Class */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><Armchair size={18} /> Seat Class</h3>
                  <div className="space-y-3">
                    {seatClasses.map((sc) => (
                      <button
                        key={sc.key}
                        onClick={() => setSeatClass(sc.key)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer bg-transparent text-left ${
                          seatClass === sc.key ? 'border-orange-500 bg-orange-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{sc.label}</p>
                          <p className="text-xs text-gray-400">{sc.desc}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm text-gray-900">${Math.round(deal.price * sc.multiplier)}</p>
                          <p className="text-xs text-gray-400">/person</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Extras */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Optional Extras</h3>
                  <div className="space-y-3">
                    {extrasItems.map((item) => (
                      <button
                        key={item.key}
                        onClick={() => toggleExtra(item.key)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer bg-transparent text-left ${
                          extras[item.key] ? 'border-orange-500 bg-orange-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${extras[item.key] ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'}`}>
                            {item.icon}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-gray-900">{item.label}</p>
                            <p className="text-xs text-gray-400">{item.desc} · +${item.price}/person</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                          extras[item.key] ? 'bg-orange-500 border-orange-500' : 'border-gray-300'
                        }`}>
                          {extras[item.key] && <CheckCircle size={14} className="text-white" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm sticky top-24">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Price Summary</h3>
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100 text-sm font-semibold text-gray-900">
                    <span>{deal.from}</span>
                    <Plane size={13} className="text-orange-500" />
                    <span>{deal.to}</span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>{seatClasses.find((s) => s.key === seatClass)?.label} x{passengers}</span>
                      <span className="font-semibold">${ticketPrice * passengers}</span>
                    </div>
                    {extras.luggage && (
                      <div className="flex justify-between text-gray-600">
                        <span>Extra Bag x{passengers}</span>
                        <span className="font-semibold">${35 * passengers}</span>
                      </div>
                    )}
                    {extras.meal && (
                      <div className="flex justify-between text-gray-600">
                        <span>In-Flight Meal x{passengers}</span>
                        <span className="font-semibold">${18 * passengers}</span>
                      </div>
                    )}
                    {extras.priority && (
                      <div className="flex justify-between text-gray-600">
                        <span>Priority Boarding x{passengers}</span>
                        <span className="font-semibold">${12 * passengers}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-100 pt-3">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Savings from deal</span>
                        <span className="text-green-600 font-semibold">-${(deal.original - deal.price) * passengers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold text-gray-900">Total</span>
                        <span className="font-extrabold text-xl text-gray-900">${total}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!canContinue}
                    className={`w-full mt-6 flex items-center justify-center gap-2 px-6 py-3.5 text-white text-sm font-semibold rounded-xl transition-all border-none shadow-lg ${
                      canContinue
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 cursor-pointer active:scale-[0.97] shadow-orange-500/25'
                        : 'bg-gray-300 cursor-not-allowed'
                    }`}
                  >
                    Continue to Payment <ArrowRight size={16} />
                  </button>
                  {!canContinue && (
                    <p className="text-xs text-gray-400 text-center mt-2">Fill in all details to continue</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2">
                <PaymentForm
                  total={total}
                  deal={deal}
                  passengers={passengers}
                  firstName={firstName}
                  lastName={lastName}
                  email={email}
                  phone={phone}
                  onSuccess={() => {
                    setBookingRef('FL-' + Math.random().toString(36).substring(2, 8).toUpperCase());
                    setStep(3);
                  }}
                />
              </div>
              <div className="lg:col-span-1">
                <OrderSummary deal={deal} passengers={passengers} seatClass={seatClass} seatClasses={seatClasses} ticketPrice={ticketPrice} extras={extras} total={total} />
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-100 shadow-sm text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle size={40} className="text-green-500" />
                </motion.div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Flight Booked!</h2>
                <p className="text-gray-500 text-sm mb-6">Your flight has been booked successfully. Check your email for details.</p>
                <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Booking Reference</span>
                    <span className="font-bold text-gray-900 font-mono">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Route</span>
                    <span className="font-semibold text-gray-900">{deal.from} → {deal.to}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Airline</span>
                    <span className="font-semibold text-gray-900">{deal.airline}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Travel Date</span>
                    <span className="font-semibold text-gray-900">{travelDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Passengers</span>
                    <span className="font-semibold text-gray-900">{passengers}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Class</span>
                    <span className="font-semibold text-gray-900">{seatClasses.find((s) => s.key === seatClass)?.label}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Passenger</span>
                    <span className="font-semibold text-gray-900">{firstName} {lastName}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="text-gray-500 font-medium">Total Paid</span>
                    <span className="font-extrabold text-lg text-gray-900">${total}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/deals')}
                  className="flex items-center justify-center gap-2 mx-auto px-8 py-3.5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer border-none shadow-lg shadow-orange-500/25 active:scale-[0.97]"
                >
                  <Tag size={16} /> Browse More Deals
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PaymentForm({ total, onSuccess, deal, passengers, firstName, lastName, email, phone }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError('');

    try {
      // In production, you would create a payment intent on your backend
      // For demo, we'll simulate successful payment
      const cardElement = elements.getElement(CardElement);

      // Create payment method
      const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: `${firstName} ${lastName}`,
          email: email,
        },
      });

      if (stripeError) {
        setError(stripeError.message);
        setLoading(false);
        return;
      }

      // Simulate successful payment (in production, verify with backend)
      setTimeout(() => {
        setLoading(false);
        onSuccess();
      }, 2000);

    } catch (err) {
      setLoading(false);
      setError('Payment failed. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
      <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2"><CreditCard size={18} /> Payment Details</h3>
      <p className="text-xs text-gray-400 mb-6">Secure payment powered by Stripe</p>

      {/* Card Input */}
      <form onSubmit={handleSubmit}>
        <div className="space-y-4 mb-6">
          {/* Card Element */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Card Information</label>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: '15px',
                      color: '#1f2937',
                      '::placeholder': { color: '#9ca3af' },
                    },
                    invalid: { color: '#ef4444' },
                  },
                }}
              />
            </div>
          </div>

          {/* Payment Methods Icons */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center text-[8px] font-bold text-gray-400">VISA</div>
            <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center text-[8px] font-bold text-gray-400">MC</div>
            <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center text-[8px] font-bold text-gray-400">AMEX</div>
            <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center text-[8px] font-bold text-gray-400">DISC</div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={!stripe || loading}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 text-white text-sm font-semibold rounded-xl transition-all border-none shadow-lg ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 cursor-pointer shadow-orange-500/25 active:scale-[0.97]'
          }`}
        >
          {loading ? (
            <><Loader2 size={16} className="animate-spin" /> Processing...</>
          ) : (
            <><Lock size={16} /> Pay ${total}</>
          )}
        </button>

        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
          <Lock size={12} />
          <span>Your payment is secure and encrypted</span>
        </div>

        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-xs text-blue-600">
            <strong>Test Card:</strong> 4242 4242 4242 4242<br/>
            <strong>Expiry:</strong> Any future date (e.g., 12/28)<br/>
            <strong>CVC:</strong> Any 3 digits (e.g., 123)
          </p>
        </div>
      </form>
    </div>
  );
}

function OrderSummary({ deal, passengers, seatClass, seatClasses, ticketPrice, extras, total }) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm sticky top-24">
      <h3 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h3>
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
        <img src={deal.image} alt={deal.to} className="w-16 h-12 object-cover rounded-lg" />
        <div>
          <p className="font-bold text-sm text-gray-900">{deal.from} → {deal.to}</p>
          <p className="text-xs text-gray-400">{deal.airline} · {passengers} passenger{passengers > 1 ? 's' : ''}</p>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>{seatClasses.find((s) => s.key === seatClass)?.label}</span>
          <span>${ticketPrice * passengers}</span>
        </div>
        {extras.luggage && (
          <div className="flex justify-between text-gray-600">
            <span>Extra Bag</span>
            <span>${35 * passengers}</span>
          </div>
        )}
        {extras.meal && (
          <div className="flex justify-between text-gray-600">
            <span>In-Flight Meal</span>
            <span>${18 * passengers}</span>
          </div>
        )}
        {extras.priority && (
          <div className="flex justify-between text-gray-600">
            <span>Priority Boarding</span>
            <span>${12 * passengers}</span>
          </div>
        )}
        <div className="border-t border-gray-100 pt-3 flex justify-between">
          <span className="font-bold text-gray-900">Total</span>
          <span className="font-extrabold text-xl text-gray-900">${total}</span>
        </div>
      </div>
    </div>
  );
}

function DealBooking() {
  const { dealId } = useParams();
  const navigate = useNavigate();
  const deal = allDeals.find((d) => d.id === Number(dealId));

  if (!deal) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Deal not found</h2>
          <p className="text-gray-500 text-sm mb-6">This deal may have expired or doesn't exist.</p>
          <button
            onClick={() => navigate('/deals')}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold rounded-xl cursor-pointer border-none shadow-lg shadow-orange-500/25"
          >
            Back to Deals
          </button>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <DealBookingForm deal={deal} />
    </Elements>
  );
}

export default DealBooking;
