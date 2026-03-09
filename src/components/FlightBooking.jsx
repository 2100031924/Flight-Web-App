import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import {
  ArrowLeft, ArrowRight, Plane, Calendar, User, Users, Clock,
  CheckCircle, Loader2, CreditCard, Luggage, Armchair, Utensils,
  Shield, MapPin,
} from 'lucide-react';
import { flightsAPI, bookingsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import flightsData from '../data/flights.json';

// Stripe publishable key
const stripePromise = loadStripe('pk_test_51T8xnI2KiRj17582GqhZdvnWOq5CWfNt2kVFRvbMVQLBmgzTb5ffGrQjH5nKD9jtZtA118aT26ShWeMyvbFRuO5Q00hwUzXRd8');

function FlightBookingForm({ flight }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [seatClass, setSeatClass] = useState('economy');
  const [extras, setExtras] = useState({ luggage: false, meal: false, priority: false });
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [bookingRef, setBookingRef] = useState('');
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const classMultiplier = seatClass === 'business' ? 2.8 : seatClass === 'premium' ? 1.6 : 1;
  const ticketPrice = Math.round(flight.price * classMultiplier);
  const extrasTotal = (extras.luggage ? 35 : 0) + (extras.meal ? 18 : 0) + (extras.priority ? 12 : 0);
  const perPassenger = ticketPrice + extrasTotal;
  const total = perPassenger * passengers;

  const toggleExtra = (key) => setExtras((prev) => ({ ...prev, [key]: !prev[key] }));

  const fromCode = flight.from.split('(')[1]?.replace(')', '') || flight.from;
  const toCode = flight.to.split('(')[1]?.replace(')', '') || flight.to;

  const stopColor =
    flight.stops === 'Non-stop'
      ? 'text-emerald-700 bg-emerald-50 border-emerald-100'
      : flight.stops === '1 Stop'
      ? 'text-amber-700 bg-amber-50 border-amber-100'
      : 'text-red-700 bg-red-50 border-red-100';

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

  const canContinue = travelDate && firstName.trim() && lastName.trim() && email.trim();

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => step === 1 ? navigate('/results') : setStep(step - 1)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer"
          >
            <ArrowLeft size={16} />
            {step === 1 ? 'Back to Search Results' : 'Back'}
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
                  step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-blue-700 text-white' : 'bg-gray-200 text-gray-500'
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
              <div className="lg:col-span-2 space-y-6">
                {/* Flight Info Card */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-700 to-blue-800 p-5 sm:p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1.5">
                        <img src={flight.logo} alt={flight.airline} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{flight.airline}</p>
                        <p className="text-blue-200 text-xs">{flight.airlineCode}</p>
                      </div>
                      <span className={`ml-auto text-xs font-semibold px-2.5 py-1 rounded-full border ${stopColor}`}>
                        {flight.stops}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-2xl sm:text-3xl font-extrabold text-white">{flight.departureTime}</p>
                        <p className="text-blue-200 text-xs mt-1">{fromCode}</p>
                      </div>
                      <div className="flex-1 flex flex-col items-center">
                        <p className="text-blue-200 text-xs flex items-center gap-1 mb-2"><Clock size={11} />{flight.duration}</p>
                        <div className="w-full flex items-center">
                          <div className="h-[2px] flex-1 bg-blue-400/40 rounded-full" />
                          <div className="mx-2 p-1 bg-blue-600 rounded-full border border-blue-400/40">
                            <Plane size={12} className="text-white" />
                          </div>
                          <div className="h-[2px] flex-1 bg-blue-400/40 rounded-full" />
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl sm:text-3xl font-extrabold text-white">{flight.arrivalTime}</p>
                        <p className="text-blue-200 text-xs mt-1">{toCode}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5"><MapPin size={14} />{flight.from} → {flight.to}</span>
                    </div>
                    <p className="text-2xl font-extrabold text-blue-700">${flight.price}<span className="text-sm font-medium text-gray-400">/person</span></p>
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
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Last Name</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Doe"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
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
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Passengers</label>
                      <div className="relative">
                        <Users size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                          value={passengers}
                          onChange={(e) => setPassengers(Number(e.target.value))}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all cursor-pointer appearance-none"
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
                          seatClass === sc.key ? 'border-blue-500 bg-blue-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{sc.label}</p>
                          <p className="text-xs text-gray-400">{sc.desc}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm text-gray-900">${Math.round(flight.price * sc.multiplier)}</p>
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
                          extras[item.key] ? 'border-blue-500 bg-blue-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${extras[item.key] ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
                            {item.icon}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-gray-900">{item.label}</p>
                            <p className="text-xs text-gray-400">{item.desc} · +${item.price}/person</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                          extras[item.key] ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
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
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
                    <div className="w-9 h-9 bg-gray-50 rounded-lg flex items-center justify-center p-1.5 border border-gray-100">
                      <img src={flight.logo} alt={flight.airline} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-900">{fromCode} → {toCode}</p>
                      <p className="text-xs text-gray-400">{flight.airline} · {flight.duration}</p>
                    </div>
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
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 cursor-pointer active:scale-[0.97] shadow-blue-500/25'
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
                  onSuccess={() => setStep(3)}
                  flight={flight}
                  passengers={passengers}
                  firstName={firstName}
                  lastName={lastName}
                  email={email}
                  seatClass={seatClass}
                  travelDate={travelDate}
                  setBookingRef={setBookingRef}
                />
              </div>
              <div className="lg:col-span-1">
                <OrderSummary flight={flight} passengers={passengers} seatClass={seatClass} seatClasses={seatClasses} ticketPrice={ticketPrice} extras={extras} total={total} fromCode={fromCode} toCode={toCode} />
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
                <p className="text-gray-500 text-sm mb-6">Your flight has been booked successfully. Confirmation sent to {email}.</p>
                <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Booking Reference</span>
                    <span className="font-bold text-gray-900 font-mono">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Route</span>
                    <span className="font-semibold text-gray-900">{flight.from} → {flight.to}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Airline</span>
                    <span className="font-semibold text-gray-900">{flight.airline} ({flight.airlineCode})</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Departure</span>
                    <span className="font-semibold text-gray-900">{flight.departureTime} → {flight.arrivalTime}</span>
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
                  onClick={() => navigate('/results')}
                  className="flex items-center justify-center gap-2 mx-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer border-none shadow-lg shadow-blue-500/25 active:scale-[0.97]"
                >
                  <Plane size={16} /> Back to Flights
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PaymentForm({ total, onSuccess, flight, passengers, firstName, lastName, email, seatClass, travelDate, setBookingRef }) {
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

    try {
      // Create booking in backend
      const passengerDetails = [
        {
          firstName,
          lastName,
          email,
          seatClass,
          travelDate
        }
      ];

      const response = await bookingsAPI.create({
        flightId: flight.id,
        passengers,
        passengerDetails
      });

      if (response.success) {
        setBookingRef(response.booking.booking_reference || 'FT-' + Math.random().toString(36).substring(2, 8).toUpperCase());
        onSuccess();
      } else {
        setError(response.message || 'Booking failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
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
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 cursor-pointer shadow-blue-500/25 active:scale-[0.97]'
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

function OrderSummary({ flight, passengers, seatClass, seatClasses, ticketPrice, extras, total, fromCode, toCode }) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm sticky top-24">
      <h3 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h3>
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center p-1.5 border border-gray-100">
          <img src={flight.logo} alt={flight.airline} className="w-full h-full object-contain" />
        </div>
        <div>
          <p className="font-bold text-sm text-gray-900">{fromCode} → {toCode}</p>
          <p className="text-xs text-gray-400">{flight.airline} · {flight.duration} · {passengers} pax</p>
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

function FlightBooking() {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFlight = async () => {
      setLoading(true);
      setError(null);

      // Try to get flight from API
      if (flightId) {
        try {
          const response = await flightsAPI.getFlight(flightId);
          if (response.success && response.flight) {
            // Transform backend flight data to match frontend format
            const backendFlight = response.flight;
            setFlight({
              id: backendFlight.id,
              from: `${backendFlight.source_city} (${backendFlight.source})`,
              to: `${backendFlight.destination_city} (${backendFlight.destination})`,
              departureTime: backendFlight.departure_time,
              arrivalTime: backendFlight.arrival_time,
              duration: backendFlight.duration,
              price: backendFlight.price,
              airline: backendFlight.airline,
              airlineCode: backendFlight.airline_code,
              stops: backendFlight.stops === 0 ? 'Non-stop' : `${backendFlight.stops} Stop`,
              logo: '/airline-logos/' + backendFlight.airline_code + '.png',
            });
            setLoading(false);
            return;
          }
        } catch (err) {
          console.error('Failed to fetch flight from API:', err);
        }
      }

      // Fallback to local data or URL params
      const staticFlight = flightsData?.find((f) => f.id === Number(flightId));
      if (staticFlight) {
        setFlight(staticFlight);
      } else {
        const flightParam = searchParams.get('flight');
        if (flightParam) {
          try {
            setFlight(JSON.parse(flightParam));
          } catch {
            setError('Flight not found');
          }
        } else {
          setError('Flight not found');
        }
      }
      setLoading(false);
    };

    fetchFlight();
  }, [flightId, searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px] flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={40} className="animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-500">Loading flight details...</p>
        </div>
      </div>
    );
  }

  if (error || !flight) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Flight not found</h2>
          <p className="text-gray-500 text-sm mb-6">This flight may no longer be available.</p>
          <button
            onClick={() => navigate('/results')}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl cursor-pointer border-none shadow-lg shadow-blue-500/25"
          >
            Back to Flights
          </button>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <FlightBookingForm flight={flight} />
    </Elements>
  );
}

export default FlightBooking;
