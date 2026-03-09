import { useState, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import {
  ArrowLeft, ArrowRight, Calendar, Users, Settings, Fuel, Star,
  Shield, Navigation, Baby, CheckCircle, Loader2, CreditCard, Car,
} from 'lucide-react';
import carsData from '../data/cars';

// Replace with your Stripe test publishable key
const stripePromise = loadStripe('pk_test_51T8xnI2KiRj17582GqhZdvnWOq5CWfNt2kVFRvbMVQLBmgzTb5ffGrQjH5nKD9jtZtA118aT26ShWeMyvbFRuO5Q00hwUzXRd8');

function BookingForm({ car }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');
  const [extras, setExtras] = useState({ insurance: false, gps: false, childSeat: false });
  const [bookingRef, setBookingRef] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const days = useMemo(() => {
    if (!pickupDate || !dropoffDate) return 0;
    const diff = (new Date(dropoffDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  }, [pickupDate, dropoffDate]);

  const extrasPerDay = (extras.insurance ? 15 : 0) + (extras.gps ? 5 : 0) + (extras.childSeat ? 8 : 0);
  const dailyTotal = car.price + extrasPerDay;
  const total = dailyTotal * days;

  const toggleExtra = (key) => setExtras((prev) => ({ ...prev, [key]: !prev[key] }));

  const extrasItems = [
    { key: 'insurance', label: 'Insurance Coverage', price: 15, icon: <Shield size={18} /> },
    { key: 'gps', label: 'GPS Navigation', price: 5, icon: <Navigation size={18} /> },
    { key: 'childSeat', label: 'Child Seat', price: 8, icon: <Baby size={18} /> },
  ];

  const canContinue = days > 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => step === 1 ? navigate('/car-rentals') : setStep(step - 1)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer"
          >
            <ArrowLeft size={16} />
            {step === 1 ? 'Back to Car Rentals' : 'Back'}
          </button>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
          {['Booking Details', 'Payment', 'Confirmation'].map((label, i) => (
            <div key={label} className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-500'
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
          {/* Step 1: Booking Details */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Column - Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Car Card */}
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-72 h-48 sm:h-auto overflow-hidden bg-gray-100">
                      <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-5 sm:p-6 flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <p className="text-[11px] text-blue-600 font-semibold uppercase tracking-wider">{car.category}</p>
                          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-0.5">{car.name}</h2>
                        </div>
                        <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">{car.provider}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5"><Users size={14} />{car.seats} seats</span>
                        <span className="flex items-center gap-1.5"><Settings size={14} />{car.transmission}</span>
                        <span className="flex items-center gap-1.5"><Fuel size={14} />{car.fuel}</span>
                        <span className="flex items-center gap-1.5"><Star size={14} className="text-amber-400 fill-amber-400" />{car.rating}</span>
                      </div>
                      <p className="text-2xl font-extrabold text-gray-900 mt-4">${car.price}<span className="text-sm font-medium text-gray-400">/day</span></p>
                    </div>
                  </div>
                </div>

                {/* Dates */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><Calendar size={18} /> Rental Dates</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Pickup Date</label>
                      <input
                        type="date"
                        value={pickupDate}
                        min={today}
                        onChange={(e) => {
                          setPickupDate(e.target.value);
                          if (dropoffDate && e.target.value >= dropoffDate) setDropoffDate('');
                        }}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Drop-off Date</label>
                      <input
                        type="date"
                        value={dropoffDate}
                        min={pickupDate || today}
                        onChange={(e) => setDropoffDate(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                  </div>
                  {days > 0 && (
                    <p className="text-sm text-gray-500 mt-3">{days} day{days > 1 ? 's' : ''} rental</p>
                  )}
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
                            <p className="text-xs text-gray-400">+${item.price}/day</p>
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
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Car rental ({days} day{days !== 1 ? 's' : ''})</span>
                      <span className="font-semibold">${car.price * days}</span>
                    </div>
                    {extras.insurance && (
                      <div className="flex justify-between text-gray-600">
                        <span>Insurance</span>
                        <span className="font-semibold">${15 * days}</span>
                      </div>
                    )}
                    {extras.gps && (
                      <div className="flex justify-between text-gray-600">
                        <span>GPS Navigation</span>
                        <span className="font-semibold">${5 * days}</span>
                      </div>
                    )}
                    {extras.childSeat && (
                      <div className="flex justify-between text-gray-600">
                        <span>Child Seat</span>
                        <span className="font-semibold">${8 * days}</span>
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
                        ? 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black cursor-pointer active:scale-[0.97]'
                        : 'bg-gray-300 cursor-not-allowed'
                    }`}
                  >
                    Continue to Payment <ArrowRight size={16} />
                  </button>
                  {!canContinue && (
                    <p className="text-xs text-gray-400 text-center mt-2">Select valid dates to continue</p>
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
                    setBookingRef('BR-' + Math.random().toString(36).substring(2, 8).toUpperCase());
                    setStep(3);
                  }}
                />
              </div>
              <div className="lg:col-span-1">
                <OrderSummary car={car} days={days} extras={extras} total={total} />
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
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Booking Confirmed!</h2>
                <p className="text-gray-500 text-sm mb-6">Your rental car has been reserved successfully.</p>
                <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Booking Reference</span>
                    <span className="font-bold text-gray-900 font-mono">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Car</span>
                    <span className="font-semibold text-gray-900">{car.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Pickup</span>
                    <span className="font-semibold text-gray-900">{pickupDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Drop-off</span>
                    <span className="font-semibold text-gray-900">{dropoffDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Duration</span>
                    <span className="font-semibold text-gray-900">{days} day{days !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="text-gray-500 font-medium">Total Paid</span>
                    <span className="font-extrabold text-lg text-gray-900">${total}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/car-rentals')}
                  className="flex items-center justify-center gap-2 mx-auto px-8 py-3.5 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white text-sm font-semibold rounded-xl transition-all cursor-pointer border-none shadow-lg active:scale-[0.97]"
                >
                  <Car size={16} /> Back to Car Rentals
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
    const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (stripeError) {
      setError(stripeError.message);
      setLoading(false);
      return;
    }

    // Simulated payment success (no backend needed for demo)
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
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black cursor-pointer active:scale-[0.97]'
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

function OrderSummary({ car, days, extras, total }) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm sticky top-24">
      <h3 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h3>
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
        <img src={car.image} alt={car.name} className="w-16 h-12 object-cover rounded-lg" />
        <div>
          <p className="font-bold text-sm text-gray-900">{car.name}</p>
          <p className="text-xs text-gray-400">{days} day{days !== 1 ? 's' : ''} rental</p>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Car rental</span>
          <span>${car.price * days}</span>
        </div>
        {extras.insurance && (
          <div className="flex justify-between text-gray-600">
            <span>Insurance</span>
            <span>${15 * days}</span>
          </div>
        )}
        {extras.gps && (
          <div className="flex justify-between text-gray-600">
            <span>GPS</span>
            <span>${5 * days}</span>
          </div>
        )}
        {extras.childSeat && (
          <div className="flex justify-between text-gray-600">
            <span>Child Seat</span>
            <span>${8 * days}</span>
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

function CarBooking() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Try static data first, then fall back to car data passed via URL
  const car = useMemo(() => {
    const staticCar = carsData.find((c) => c.id === Number(carId));
    if (staticCar) return staticCar;

    const carParam = searchParams.get('car');
    if (carParam) {
      try {
        return JSON.parse(carParam);
      } catch {
        return null;
      }
    }
    return null;
  }, [carId, searchParams]);

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Car not found</h2>
          <p className="text-gray-500 text-sm mb-6">The car you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/car-rentals')}
            className="px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white text-sm font-semibold rounded-xl cursor-pointer border-none shadow-lg"
          >
            Back to Car Rentals
          </button>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <BookingForm car={car} />
    </Elements>
  );
}

export default CarBooking;
