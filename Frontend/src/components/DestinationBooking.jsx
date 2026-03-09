import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import {
  ArrowLeft, ArrowRight, Plane, Calendar, User, Users, MapPin,
  CheckCircle, Loader2, CreditCard, Luggage, Armchair, Utensils,
  Shield, Clock,
} from 'lucide-react';
import destinationsData from '../data/destinations.json';

// Replace with your Stripe test publishable key
const stripePromise = loadStripe('pk_test_51T8xnI2KiRj17582GqhZdvnWOq5CWfNt2kVFRvbMVQLBmgzTb5ffGrQjH5nKD9jtZtA118aT26ShWeMyvbFRuO5Q00hwUzXRd8');

function DestinationBookingForm({ dest }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [departFrom, setDepartFrom] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [tripType, setTripType] = useState('roundtrip');
  const [seatClass, setSeatClass] = useState('economy');
  const [extras, setExtras] = useState({ luggage: false, meal: false, priority: false });
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const classMultiplier = seatClass === 'business' ? 2.8 : seatClass === 'premium' ? 1.6 : 1;
  const ticketPrice = Math.round(dest.price * classMultiplier);
  const tripMultiplier = tripType === 'roundtrip' ? 2 : 1;
  const extrasTotal = (extras.luggage ? 35 : 0) + (extras.meal ? 18 : 0) + (extras.priority ? 12 : 0);
  const perPassenger = (ticketPrice * tripMultiplier) + extrasTotal;
  const total = perPassenger * passengers;

  const toggleExtra = (key) => setExtras((prev) => ({ ...prev, [key]: !prev[key] }));

  const departureCities = [
    'New York (JFK)', 'Los Angeles (LAX)', 'Chicago (ORD)', 'Miami (MIA)',
    'Dallas (DFW)', 'San Francisco (SFO)', 'Seattle (SEA)', 'Atlanta (ATL)',
  ].filter((c) => !c.includes(dest.code));

  const seatClasses = [
    { key: 'economy', label: 'Economy', desc: 'Standard seat with carry-on baggage', multiplier: 1 },
    { key: 'premium', label: 'Premium Economy', desc: 'Extra legroom, priority boarding & 2 bags', multiplier: 1.6 },
    { key: 'business', label: 'Business Class', desc: 'Lie-flat seat, lounge access, premium meals', multiplier: 2.8 },
  ];

  const extrasItems = [
    { key: 'luggage', label: 'Extra Checked Bag', price: 35, icon: <Luggage size={18} />, desc: '23kg checked luggage' },
    { key: 'meal', label: 'Premium Meal', price: 18, icon: <Utensils size={18} />, desc: 'Chef-curated meal & beverages' },
    { key: 'priority', label: 'Priority Boarding', price: 12, icon: <Shield size={18} />, desc: 'Board first & fast-track security' },
  ];

  const canContinue = departFrom && travelDate && firstName.trim() && lastName.trim() && email.trim() && (tripType === 'oneway' || returnDate);

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Hero Banner */}
      <div className="relative h-52 sm:h-64 overflow-hidden">
        <img src={dest.image} alt={dest.city} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
          <button
            onClick={() => step === 1 ? navigate('/') : setStep(step - 1)}
            className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-2 cursor-pointer"
          >
            <ArrowLeft size={16} />
            {step === 1 ? 'Back to Home' : 'Back'}
          </button>
        </div>
        <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
          <div className="flex items-center gap-1.5 text-white/70 text-xs mb-1">
            <MapPin size={12} />
            {dest.code}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{dest.city}</h1>
          <p className="text-amber-400 font-bold text-sm mt-1">Flights from ${dest.price}</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
          {['Trip Details', 'Payment', 'Confirmation'].map((label, i) => (
            <div key={label} className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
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
          {/* Step 1: Trip Details */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2 space-y-6">
                {/* Passenger Info */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><User size={18} /> Passenger Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">First Name</label>
                      <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="John" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Last Name</label>
                      <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Doe" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email</label>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                    </div>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><Plane size={18} /> Flight Details</h3>

                  {/* Trip Type */}
                  <div className="flex gap-3 mb-5">
                    {[{ key: 'roundtrip', label: 'Round Trip' }, { key: 'oneway', label: 'One Way' }].map((t) => (
                      <button
                        key={t.key}
                        onClick={() => setTripType(t.key)}
                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border-2 bg-transparent ${
                          tripType === t.key ? 'border-indigo-500 text-indigo-600 bg-indigo-50/50' : 'border-gray-100 text-gray-500 hover:border-gray-200'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Departing From</label>
                      <div className="relative">
                        <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                          value={departFrom}
                          onChange={(e) => setDepartFrom(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all cursor-pointer appearance-none"
                        >
                          <option value="">Select city</option>
                          {departureCities.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Destination</label>
                      <div className="relative">
                        <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" value={`${dest.city} (${dest.code})`} readOnly className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none cursor-not-allowed" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Departure Date</label>
                      <input
                        type="date"
                        value={travelDate}
                        min={today}
                        onChange={(e) => {
                          setTravelDate(e.target.value);
                          if (returnDate && e.target.value >= returnDate) setReturnDate('');
                        }}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all"
                      />
                    </div>
                    {tripType === 'roundtrip' && (
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5">Return Date</label>
                        <input
                          type="date"
                          value={returnDate}
                          min={travelDate || today}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all"
                        />
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Passengers</label>
                      <div className="relative">
                        <Users size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                          value={passengers}
                          onChange={(e) => setPassengers(Number(e.target.value))}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all cursor-pointer appearance-none"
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
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><Armchair size={18} /> Cabin Class</h3>
                  <div className="space-y-3">
                    {seatClasses.map((sc) => (
                      <button
                        key={sc.key}
                        onClick={() => setSeatClass(sc.key)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer bg-transparent text-left ${
                          seatClass === sc.key ? 'border-indigo-500 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{sc.label}</p>
                          <p className="text-xs text-gray-400">{sc.desc}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm text-gray-900">${Math.round(dest.price * sc.multiplier)}</p>
                          <p className="text-xs text-gray-400">/person {tripType === 'roundtrip' ? '(one way)' : ''}</p>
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
                          extras[item.key] ? 'border-indigo-500 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${extras[item.key] ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-400'}`}>
                            {item.icon}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-gray-900">{item.label}</p>
                            <p className="text-xs text-gray-400">{item.desc} · +${item.price}/person</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                          extras[item.key] ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300'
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
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                    <img src={dest.image} alt={dest.city} className="w-14 h-10 object-cover rounded-lg" />
                    <div>
                      <p className="font-bold text-sm text-gray-900">{departFrom ? departFrom.split('(')[0].trim() : '—'} → {dest.city}</p>
                      <p className="text-xs text-gray-400">{tripType === 'roundtrip' ? 'Round Trip' : 'One Way'} · {passengers} pax</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>{seatClasses.find((s) => s.key === seatClass)?.label} x{passengers}</span>
                      <span className="font-semibold">${ticketPrice * tripMultiplier * passengers}</span>
                    </div>
                    {tripType === 'roundtrip' && (
                      <p className="text-xs text-gray-400">Includes outbound + return</p>
                    )}
                    {extras.luggage && (
                      <div className="flex justify-between text-gray-600">
                        <span>Extra Bag x{passengers}</span>
                        <span className="font-semibold">${35 * passengers}</span>
                      </div>
                    )}
                    {extras.meal && (
                      <div className="flex justify-between text-gray-600">
                        <span>Premium Meal x{passengers}</span>
                        <span className="font-semibold">${18 * passengers}</span>
                      </div>
                    )}
                    {extras.priority && (
                      <div className="flex justify-between text-gray-600">
                        <span>Priority Boarding x{passengers}</span>
                        <span className="font-semibold">${12 * passengers}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-100 pt-3 flex justify-between">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="font-extrabold text-xl text-gray-900">${total}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!canContinue}
                    className={`w-full mt-6 flex items-center justify-center gap-2 px-6 py-3.5 text-white text-sm font-semibold rounded-xl transition-all border-none shadow-lg ${
                      canContinue
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 cursor-pointer active:scale-[0.97] shadow-indigo-500/25'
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
                  onSuccess={() => {
                    setBookingRef('DT-' + Math.random().toString(36).substring(2, 8).toUpperCase());
                    setStep(3);
                  }}
                />
              </div>
              <div className="lg:col-span-1">
                <OrderSummary dest={dest} departFrom={departFrom} passengers={passengers} tripType={tripType} seatClass={seatClass} seatClasses={seatClasses} ticketPrice={ticketPrice} tripMultiplier={tripMultiplier} extras={extras} total={total} />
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
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Trip Booked!</h2>
                <p className="text-gray-500 text-sm mb-6">Your flight to {dest.city} has been booked. Confirmation sent to {email}.</p>
                <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Booking Reference</span>
                    <span className="font-bold text-gray-900 font-mono">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Route</span>
                    <span className="font-semibold text-gray-900">{departFrom ? departFrom.split('(')[0].trim() : ''} → {dest.city}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Trip Type</span>
                    <span className="font-semibold text-gray-900">{tripType === 'roundtrip' ? 'Round Trip' : 'One Way'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Departure</span>
                    <span className="font-semibold text-gray-900">{travelDate}</span>
                  </div>
                  {tripType === 'roundtrip' && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Return</span>
                      <span className="font-semibold text-gray-900">{returnDate}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Passengers</span>
                    <span className="font-semibold text-gray-900">{passengers}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Cabin</span>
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
                  onClick={() => navigate('/')}
                  className="flex items-center justify-center gap-2 mx-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer border-none shadow-lg shadow-indigo-500/25 active:scale-[0.97]"
                >
                  <MapPin size={16} /> Explore More Destinations
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PaymentForm({ total, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError('');

    const cardElement = elements.getElement(CardElement);
    const { error: stripeError } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (stripeError) {
      setError(stripeError.message);
      setLoading(false);
      return;
    }

    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
      <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2"><CreditCard size={18} /> Payment Details</h3>
      <p className="text-xs text-gray-400 mb-6">Your payment info is secure and encrypted</p>
      <form onSubmit={handleSubmit}>
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl mb-4">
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
        {error && <p className="text-sm text-red-500 mb-4">{error}</p>}
        <button
          type="submit"
          disabled={!stripe || loading}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 text-white text-sm font-semibold rounded-xl transition-all border-none shadow-lg ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 cursor-pointer shadow-indigo-500/25 active:scale-[0.97]'
          }`}
        >
          {loading ? (
            <><Loader2 size={16} className="animate-spin" /> Processing...</>
          ) : (
            <>Pay ${total}</>
          )}
        </button>
      </form>
    </div>
  );
}

function OrderSummary({ dest, departFrom, passengers, tripType, seatClass, seatClasses, ticketPrice, tripMultiplier, extras, total }) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm sticky top-24">
      <h3 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h3>
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
        <img src={dest.image} alt={dest.city} className="w-14 h-10 object-cover rounded-lg" />
        <div>
          <p className="font-bold text-sm text-gray-900">Flight to {dest.city}</p>
          <p className="text-xs text-gray-400">{tripType === 'roundtrip' ? 'Round Trip' : 'One Way'} · {passengers} pax</p>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>{seatClasses.find((s) => s.key === seatClass)?.label}</span>
          <span>${ticketPrice * tripMultiplier * passengers}</span>
        </div>
        {extras.luggage && (
          <div className="flex justify-between text-gray-600">
            <span>Extra Bag</span>
            <span>${35 * passengers}</span>
          </div>
        )}
        {extras.meal && (
          <div className="flex justify-between text-gray-600">
            <span>Premium Meal</span>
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

function DestinationBooking() {
  const { destId } = useParams();
  const navigate = useNavigate();
  const dest = destinationsData.find((d) => d.id === Number(destId));

  if (!dest) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Destination not found</h2>
          <p className="text-gray-500 text-sm mb-6">This destination doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-sm font-semibold rounded-xl cursor-pointer border-none shadow-lg shadow-indigo-500/25"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <DestinationBookingForm dest={dest} />
    </Elements>
  );
}

export default DestinationBooking;
