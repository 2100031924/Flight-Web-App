import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag, Clock, Plane, ArrowRight, Star, Calendar, Users, GraduationCap, Briefcase, Heart, Ticket, Percent, Sparkles, Check, Loader2 } from 'lucide-react';

const dealCategories = [
  { id: 'weekend', label: 'Weekend Deals', icon: <Calendar size={16} /> },
  { id: 'student', label: 'Student Discounts', icon: <GraduationCap size={16} /> },
  { id: 'business', label: 'Business Travel', icon: <Briefcase size={16} /> },
  { id: 'lastminute', label: 'Last Minute', icon: <Clock size={16} /> },
  { id: 'coupons', label: 'Coupons', icon: <Tag size={16} /> },
];

const weekendDeals = [
  { id: 1, from: 'New York', to: 'Miami', price: 129, original: 199, discount: '35%', rating: 4.7, airline: 'Delta', image: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=400', expires: '2 days' },
  { id: 2, from: 'Los Angeles', to: 'Las Vegas', price: 89, original: 149, discount: '40%', rating: 4.5, airline: 'Southwest', image: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=400', expires: '3 days' },
  { id: 3, from: 'Chicago', to: 'Orlando', price: 109, original: 179, discount: '39%', rating: 4.6, airline: 'United', image: 'https://images.unsplash.com/photo-1575986767340-5d17ae767ab0?w=400', expires: '1 day' },
  { id: 4, from: 'San Francisco', to: 'Seattle', price: 99, original: 159, discount: '38%', rating: 4.8, airline: 'Alaska', image: 'https://images.unsplash.com/photo-1438401171849-74ac270044ee?w=400', expires: '4 days' },
];

const studentDeals = [
  { id: 5, from: 'New York', to: 'London', price: 349, original: 599, discount: '42%', airline: 'British Airways', studentDiscount: 'Extra 10% off with .edu', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400', expires: '5 days' },
  { id: 6, from: 'Los Angeles', to: 'Tokyo', price: 499, original: 899, discount: '44%', airline: 'Japan Airlines', studentDiscount: 'Student fares available', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400', expires: '7 days' },
  { id: 7, from: 'Chicago', to: 'Paris', price: 399, original: 699, discount: '43%', airline: 'Air France', studentDiscount: 'ISIC card required', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400', expires: '6 days' },
];

function DealCard({ deal, type }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl overflow-hidden group cursor-pointer"
      onClick={() => navigate(`/deal-booking/${deal.id}`)}
    >
      <div className="relative h-40 overflow-hidden">
        <img src={deal.image} alt={deal.to} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {type === 'student' && (
          <div className="absolute top-3 left-3 bg-purple-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1">
            <GraduationCap size={12} />
            STUDENT
          </div>
        )}
        <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg">
          {deal.discount} OFF
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white font-bold text-sm">{deal.from} → {deal.to}</p>
          <p className="text-white/70 text-xs">{deal.airline}</p>
        </div>
      </div>
      <div className="p-4">
        {type === 'student' && deal.studentDiscount && (
          <p className="text-xs text-purple-600 font-medium mb-2 flex items-center gap-1">
            <Sparkles size={12} />
            {deal.studentDiscount}
          </p>
        )}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-400 line-through">${deal.original}</p>
            <p className="text-2xl font-bold text-blue-600">${deal.price}</p>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock size={12} />
            {deal.expires}
          </div>
        </div>
        {deal.rating && (
          <div className="flex items-center gap-1 mt-2">
            <Star size={12} className="text-amber-400 fill-current" />
            <span className="text-xs font-medium">{deal.rating}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function CouponCard({ code, discount, description, expires }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-r from-blue-50 to-purple-50 border border-dashed border-blue-200 rounded-2xl p-4 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
          <Percent size={20} className="text-blue-600" />
        </div>
        <div>
          <p className="font-bold text-gray-900">{discount} OFF</p>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-mono text-sm font-bold text-blue-600 bg-white px-3 py-1 rounded-lg border border-blue-200">
          {code}
        </p>
        <p className="text-[10px] text-gray-400 mt-1">Expires: {expires}</p>
      </div>
    </motion.div>
  );
}

function TravelDeals() {
  const [activeCategory, setActiveCategory] = useState('weekend');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
    }, 1000);
  };

  const deals = activeCategory === 'weekend' ? weekendDeals :
               activeCategory === 'student' ? studentDeals :
               activeCategory === 'coupons' ? [] : [];

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-blue-700 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full text-white text-xs sm:text-sm font-semibold mb-5">
              <Sparkles size={15} />
              Exclusive Offers
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Special <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Travel Deals</span>
            </h1>
            <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto">
              Save big with weekend getaways, student discounts, and exclusive coupons.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="flex gap-2 overflow-x-auto pb-2 justify-center">
          {dealCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === category.id
                  ? 'bg-white shadow-lg text-blue-600'
                  : 'bg-white/80 text-gray-600 hover:bg-white'
              }`}
            >
              {category.icon}
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Deals */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeCategory === 'coupons' ? (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Coupons</h2>
            <CouponCard code="FLY50" discount="50%" description="New user discount" expires="Dec 31, 2026" />
            <CouponCard code="STUDENT20" discount="20%" description="Student discount (.edu)" expires="Jun 30, 2026" />
            <CouponCard code="WEEKEND15" discount="15%" description="Weekend getaway" expires="Mar 31, 2026" />
            <CouponCard code="LOYALTY25" discount="25%" description="Loyalty program members" expires="Dec 31, 2026" />
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {dealCategories.find(c => c.id === activeCategory)?.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {deals.map((deal, index) => (
                <motion.div
                  key={deal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <DealCard deal={deal} type={activeCategory} />
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* Newsletter */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 sm:p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Get More Deals!</h3>
          <p className="text-blue-100 mb-6 max-w-md mx-auto">
            Subscribe to get exclusive deals and flash sales delivered to your inbox.
          </p>
          {subscribed ? (
            <div className="flex items-center justify-center gap-2 px-6 py-3 bg-white/20 rounded-xl text-white font-medium max-w-md mx-auto">
              <Check size={18} />
              Thanks for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : 'Subscribe'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default TravelDeals;
