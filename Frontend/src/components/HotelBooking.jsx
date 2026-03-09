import { useState, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import {
  ArrowLeft, ArrowRight, Calendar, Users, Star, MapPin,
  CheckCircle, Loader2, CreditCard, Hotel, Wifi, Utensils,
  Dumbbell, Car, Coffee, Sparkles, ConciergeBell,
} from 'lucide-react';
import hotelsData from '../data/hotels';

// Replace with your Stripe test publishable key
const stripePromise = loadStripe('pk_test_51T8xnI2KiRj17582GqhZdvnWOq5CWfNt2kVFRvbMVQLBmgzTb5ffGrQjH5nKD9jtZtA118aT26ShWeMyvbFRuO5Q00hwUzXRd8');

const amenityLabels = {
  wifi: { label: 'Free WiFi', icon: <Wifi size={14} /> },
  restaurant: { label: 'Restaurant', icon: <Utensils size={14} /> },
  gym: { label: 'Fitness Center', icon: <Dumbbell size={14} /> },
  parking: { label: 'Free Parking', icon: <Car size={14} /> },
};

function HotelBookingForm({ hotel }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState('standard');
  const [extras, setExtras] = useState({ breakfast: false, spa: false, concierge: false });
  const [bookingRef, setBookingRef] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const roomMultiplier = roomType === 'deluxe' ? 1.5 : roomType === 'suite' ? 2.2 : 1;
  const roomPrice = Math.round(hotel.price * roomMultiplier);
  const extrasPerNight = (extras.breakfast ? 25 : 0) + (extras.spa ? 40 : 0) + (extras.concierge ? 15 : 0);
  const nightlyTotal = roomPrice + extrasPerNight;
  const total = nightlyTotal * nights;

  const toggleExtra = (key) => setExtras((prev) => ({ ...prev, [key]: !prev[key] }));

  const roomTypes = [
    { key: 'standard', label: 'Standard Room', desc: 'Comfortable room with all essentials', multiplier: 1 },
    { key: 'deluxe', label: 'Deluxe Room', desc: 'Spacious room with city view', multiplier: 1.5 },
    { key: 'suite', label: 'Executive Suite', desc: 'Luxury suite with living area', multiplier: 2.2 },
  ];

  const extrasItems = [
    { key: 'breakfast', label: 'Daily Breakfast', price: 25, icon: <Coffee size={18} /> },
    { key: 'spa', label: 'Spa & Wellness Access', price: 40, icon: <Sparkles size={18} /> },
    { key: 'concierge', label: 'Priority Concierge', price: 15, icon: <ConciergeBell size={18} /> },
  ];

  const canContinue = nights > 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => step === 1 ? navigate('/hotels') : setStep(step - 1)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer"
          >
            <ArrowLeft size={16} />
            {step === 1 ? 'Back to Hotels' : 'Back'}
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
                {/* Hotel Card */}
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-72 h-48 sm:h-auto overflow-hidden bg-gray-100">
                      <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-5 sm:p-6 flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          {hotel.tag && (
                            <span className="inline-block text-[10px] text-white bg-blue-600 font-bold px-2 py-0.5 rounded-md mb-1.5">{hotel.tag}</span>
                          )}
                          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">{hotel.name}</h2>
                          <p className="text-sm text-gray-400 mt-1 flex items-center gap-1"><MapPin size={13} />{hotel.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center gap-1 text-sm">
                          <Star size={14} className="text-amber-400 fill-amber-400" />
                          <span className="font-bold text-gray-900">{hotel.rating}</span>
                          <span className="text-gray-400 text-xs">({hotel.reviews.toLocaleString()} reviews)</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        {hotel.amenities.map((a) => (
                          <div key={a} className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
                            {amenityLabels[a]?.icon} {amenityLabels[a]?.label}
                          </div>
                        ))}
                      </div>
                      <p className="text-2xl font-extrabold text-blue-700 mt-4">${hotel.price}<span className="text-sm font-medium text-gray-400">/night</span></p>
                    </div>
                  </div>
                </div>

                {/* Dates & Guests */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2"><Calendar size={18} /> Stay Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Check-in Date</label>
                      <input
                        type="date"
                        value={checkIn}
                        min={today}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          if (checkOut && e.target.value >= checkOut) setCheckOut('');
                        }}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Check-out Date</label>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn || today}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Guests</label>
                      <div className="relative">
                        <Users size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all cursor-pointer appearance-none"
                        >
                          {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  {nights > 0 && (
                    <p className="text-sm text-gray-500 mt-3">{nights} night{nights > 1 ? 's' : ''} stay</p>
                  )}
                </div>

                {/* Room Type */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Room Type</h3>
                  <div className="space-y-3">
                    {roomTypes.map((room) => (
                      <button
                        key={room.key}
                        onClick={() => setRoomType(room.key)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer bg-transparent text-left ${
                          roomType === room.key ? 'border-blue-500 bg-blue-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{room.label}</p>
                          <p className="text-xs text-gray-400">{room.desc}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm text-gray-900">${Math.round(hotel.price * room.multiplier)}</p>
                          <p className="text-xs text-gray-400">/night</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Extras */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Optional Add-ons</h3>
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
                            <p className="text-xs text-gray-400">+${item.price}/night</p>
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
                      <span>{roomTypes.find((r) => r.key === roomType)?.label} ({nights} night{nights !== 1 ? 's' : ''})</span>
                      <span className="font-semibold">${roomPrice * nights}</span>
                    </div>
                    {extras.breakfast && (
                      <div className="flex justify-between text-gray-600">
                        <span>Daily Breakfast</span>
                        <span className="font-semibold">${25 * nights}</span>
                      </div>
                    )}
                    {extras.spa && (
                      <div className="flex justify-between text-gray-600">
                        <span>Spa & Wellness</span>
                        <span className="font-semibold">${40 * nights}</span>
                      </div>
                    )}
                    {extras.concierge && (
                      <div className="flex justify-between text-gray-600">
                        <span>Priority Concierge</span>
                        <span className="font-semibold">${15 * nights}</span>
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
                    setBookingRef('HB-' + Math.random().toString(36).substring(2, 8).toUpperCase());
                    setStep(3);
                  }}
                />
              </div>
              <div className="lg:col-span-1">
                <OrderSummary hotel={hotel} nights={nights} guests={guests} roomType={roomType} roomTypes={roomTypes} roomPrice={roomPrice} extras={extras} total={total} />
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
                <p className="text-gray-500 text-sm mb-6">Your hotel room has been reserved successfully.</p>
                <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Booking Reference</span>
                    <span className="font-bold text-gray-900 font-mono">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Hotel</span>
                    <span className="font-semibold text-gray-900">{hotel.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Location</span>
                    <span className="font-semibold text-gray-900">{hotel.location}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Room</span>
                    <span className="font-semibold text-gray-900">{roomTypes.find((r) => r.key === roomType)?.label}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Check-in</span>
                    <span className="font-semibold text-gray-900">{checkIn}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Check-out</span>
                    <span className="font-semibold text-gray-900">{checkOut}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Guests</span>
                    <span className="font-semibold text-gray-900">{guests} Guest{guests > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Duration</span>
                    <span className="font-semibold text-gray-900">{nights} night{nights !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="text-gray-500 font-medium">Total Paid</span>
                    <span className="font-extrabold text-lg text-gray-900">${total}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/hotels')}
                  className="flex items-center justify-center gap-2 mx-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer border-none shadow-lg shadow-blue-500/25 active:scale-[0.97]"
                >
                  <Hotel size={16} /> Back to Hotels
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

function OrderSummary({ hotel, nights, guests, roomType, roomTypes, roomPrice, extras, total }) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm sticky top-24">
      <h3 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h3>
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
        <img src={hotel.image} alt={hotel.name} className="w-16 h-12 object-cover rounded-lg" />
        <div>
          <p className="font-bold text-sm text-gray-900">{hotel.name}</p>
          <p className="text-xs text-gray-400">{nights} night{nights !== 1 ? 's' : ''} · {guests} guest{guests > 1 ? 's' : ''}</p>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>{roomTypes.find((r) => r.key === roomType)?.label}</span>
          <span>${roomPrice * nights}</span>
        </div>
        {extras.breakfast && (
          <div className="flex justify-between text-gray-600">
            <span>Breakfast</span>
            <span>${25 * nights}</span>
          </div>
        )}
        {extras.spa && (
          <div className="flex justify-between text-gray-600">
            <span>Spa & Wellness</span>
            <span>${40 * nights}</span>
          </div>
        )}
        {extras.concierge && (
          <div className="flex justify-between text-gray-600">
            <span>Concierge</span>
            <span>${15 * nights}</span>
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

function HotelBooking() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Try static data first, then fall back to hotel data passed via URL
  const hotel = useMemo(() => {
    const staticHotel = hotelsData.find((h) => h.id === Number(hotelId));
    if (staticHotel) return staticHotel;

    const hotelParam = searchParams.get('hotel');
    if (hotelParam) {
      try {
        return JSON.parse(hotelParam);
      } catch {
        return null;
      }
    }
    return null;
  }, [hotelId, searchParams]);

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Hotel not found</h2>
          <p className="text-gray-500 text-sm mb-6">The hotel you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/hotels')}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl cursor-pointer border-none shadow-lg shadow-blue-500/25"
          >
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <HotelBookingForm hotel={hotel} />
    </Elements>
  );
}

export default HotelBooking;
