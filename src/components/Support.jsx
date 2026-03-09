import { useState } from 'react';
import { motion } from 'framer-motion';
import { Headphones, Search, Phone, Mail, MessageCircle, Clock, ChevronDown, ChevronUp, MapPin, Globe, Shield, CreditCard, Plane, Luggage, X } from 'lucide-react';

const faqs = [
  // Flights
  { q: 'How do I cancel or change my flight booking?', a: 'You can cancel or modify your booking from the "My Trips" section. Log in, find your booking, and click "Manage Booking." Free cancellation is available up to 24 hours before departure for most tickets.', category: 'Flights' },
  { q: 'How do I check my flight status?', a: 'Enter your flight number or booking reference in the "Flight Status" tool on our homepage. You can also enable push notifications for real-time updates on delays or gate changes.', category: 'Flights' },
  { q: 'Can I select my seat in advance?', a: 'Yes! Seat selection is available during booking or anytime after through "Manage Booking." Some airlines offer free seat selection while others may charge a fee for premium seats.', category: 'Flights' },
  { q: 'What happens if my flight is delayed or cancelled?', a: 'If your flight is delayed by more than 3 hours or cancelled, you are entitled to rebooking on the next available flight at no extra cost, or a full refund. We will notify you via email and SMS with your options.', category: 'Flights' },
  { q: 'Can I book a multi-city or round-trip flight?', a: 'Yes, our search supports Round Trip, One Way, and Multi City itineraries. Select your preferred trip type on the search form before entering your destinations.', category: 'Flights' },

  // Payments
  { q: 'What is your refund policy?', a: 'Refunds are processed within 5-10 business days to the original payment method. Refundable tickets get a full refund. Non-refundable tickets receive credit for future travel minus any applicable fees.', category: 'Payments' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, Amex), debit cards, PayPal, Apple Pay, and Google Pay. Payment plans are available for bookings over $500.', category: 'Payments' },
  { q: 'Is my payment information secure?', a: 'Absolutely. We use 256-bit SSL encryption and are PCI DSS Level 1 compliant. Your card details are never stored on our servers — they are tokenized through Stripe for maximum security.', category: 'Payments' },
  { q: 'Can I pay in a different currency?', a: 'Yes, we support over 40 currencies. The currency is automatically detected based on your location, but you can change it from the settings. Exchange rates are updated daily.', category: 'Payments' },
  { q: 'Why was my payment declined?', a: 'Common reasons include insufficient funds, incorrect card details, or your bank blocking the transaction. Try using a different card, or contact your bank to authorize the payment. You can also try PayPal as an alternative.', category: 'Payments' },

  // Baggage
  { q: 'How can I add extra baggage to my booking?', a: 'You can add extra baggage through your booking confirmation email or the "My Trips" section. Additional baggage fees vary by airline and route. It is usually cheaper to add baggage online than at the airport.', category: 'Baggage' },
  { q: 'What is the baggage allowance for my flight?', a: 'Baggage allowance depends on your airline, route, and cabin class. Economy typically allows 1 checked bag (23kg) and 1 carry-on (7-10kg). Business and First Class usually allow 2 checked bags (32kg each). Check your booking confirmation for exact details.', category: 'Baggage' },
  { q: 'What should I do if my baggage is lost or damaged?', a: 'Report lost or damaged baggage immediately at the airline\'s baggage counter at the airport. File a Property Irregularity Report (PIR) and keep the reference number. Airlines typically locate bags within 48 hours. Compensation is available under the Montreal Convention.', category: 'Baggage' },
  { q: 'Can I carry sports equipment or musical instruments?', a: 'Yes, most airlines allow sports equipment and musical instruments but they may count as part of your baggage allowance or require a special fee. Large instruments may need a separate seat. Contact the airline directly for specific policies.', category: 'Baggage' },

  // Insurance
  { q: 'What does travel insurance cover?', a: 'Our travel insurance covers trip cancellation, medical emergencies abroad, lost or delayed baggage, flight delays, and personal liability. Premium plans also include adventure sports cover, rental car damage, and 24/7 emergency assistance.', category: 'Insurance' },
  { q: 'How do I file an insurance claim?', a: 'Go to "My Trips" → select your booking → click "Insurance Claim." Upload supporting documents (receipts, medical reports, police reports if applicable). Claims are typically reviewed within 5-7 business days and paid out within 14 days.', category: 'Insurance' },
  { q: 'Can I purchase insurance after booking?', a: 'Yes, you can add travel insurance up to 48 hours before your departure date through the "My Trips" section. However, we recommend purchasing at the time of booking for the best coverage and rates.', category: 'Insurance' },
  { q: 'Does insurance cover COVID-related cancellations?', a: 'Yes, our Comprehensive and Premium plans cover trip cancellation due to COVID-19 diagnosis, mandatory quarantine, or government-imposed travel restrictions. Medical expenses abroad due to COVID are also covered.', category: 'Insurance' },

  // Travel Docs
  { q: 'What travel documents do I need for international flights?', a: 'You will need a valid passport (with at least 6 months validity), a visa if required by the destination country, your flight booking confirmation, and any health documents (vaccination certificates, COVID tests if applicable).', category: 'Travel Docs' },
  { q: 'How do I check visa requirements for my destination?', a: 'Use our "Visa Checker" tool on the homepage — enter your nationality and destination to see visa requirements instantly. We also provide links to official embassy websites for visa applications.', category: 'Travel Docs' },
  { q: 'Can I travel with an expired passport?', a: 'No. Most countries require your passport to be valid for at least 6 months beyond your travel dates. Some countries require even longer validity. Renew your passport well in advance of your trip.', category: 'Travel Docs' },
  { q: 'Do I need a transit visa for connecting flights?', a: 'It depends on the transit country and your nationality. Some countries like Singapore and UAE offer visa-free transit for short layovers. Others like the US and UK require a transit visa. Check the specific transit country\'s requirements before booking.', category: 'Travel Docs' },

  // Destinations
  { q: 'What are the most popular destinations right now?', a: 'Currently trending: Dubai, Bali, Tokyo, Paris, and the Maldives for international travel. For domestic Indian travel, Goa, Manali, Jaipur, and Kerala are top picks. Check our Deals page for discounted fares to popular destinations.', category: 'Destinations' },
  { q: 'Do you offer destination guides or travel tips?', a: 'Yes! Each destination page includes a travel guide with top attractions, local cuisine, best time to visit, budget tips, and cultural etiquette. Look for the "Explore" section on any destination page.', category: 'Destinations' },
  { q: 'Can I book hotels and cars at my destination?', a: 'Absolutely. We offer hotels in 150,000+ properties worldwide and car rentals in major cities. You can book them separately from the Hotels and Car Rentals sections, or bundle them with your flight for additional discounts.', category: 'Destinations' },
  { q: 'How do I find the cheapest time to visit a destination?', a: 'Use our "Fare Calendar" feature when searching for flights — it shows the cheapest dates across the month. Generally, shoulder seasons (just before or after peak season) offer the best combination of good weather and lower prices.', category: 'Destinations' },
];

const contactOptions = [
  { icon: <Phone size={22} />, title: 'Call Us', desc: '24/7 Available', detail: '1-800-SKY-VOYAGE', color: 'from-blue-500 to-blue-700' },
  { icon: <MessageCircle size={22} />, title: 'Live Chat', desc: 'Average wait: 2 min', detail: 'Start Chat Now', color: 'from-emerald-500 to-emerald-700' },
  { icon: <Mail size={22} />, title: 'Email Us', desc: 'Reply within 24 hrs', detail: 'support@skyvoyage.com', color: 'from-purple-500 to-purple-700' },
];

const topics = [
  { icon: <Plane size={20} />, label: 'Flights' },
  { icon: <CreditCard size={20} />, label: 'Payments' },
  { icon: <Luggage size={20} />, label: 'Baggage' },
  { icon: <Shield size={20} />, label: 'Insurance' },
  { icon: <Globe size={20} />, label: 'Travel Docs' },
  { icon: <MapPin size={20} />, label: 'Destinations' },
];

function Support({ onOpenChatbot }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);

  const handleTopicClick = (label) => {
    if (activeTopic === label) {
      setActiveTopic(null);
    } else {
      setActiveTopic(label);
      setSearchQuery('');
    }
    setOpenFaq(null);
  };

  const handleContactClick = (title) => {
    if (title === 'Live Chat' && onOpenChatbot) {
      onOpenChatbot();
    } else if (title === 'Call Us') {
      window.open('tel:1-800-759-86923');
    } else if (title === 'Email Us') {
      window.open('mailto:support@skyvoyage.com');
    }
  };

  const clearFilters = () => {
    setActiveTopic(null);
    setSearchQuery('');
    setOpenFaq(null);
  };

  const filteredFaqs = faqs.filter((faq) => {
    // Filter by active topic first
    if (activeTopic && faq.category !== activeTopic) return false;
    // Then filter by search query
    if (searchQuery) {
      return faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-[64px] sm:pt-[70px]">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.08),transparent)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full text-white/90 text-xs sm:text-sm font-medium mb-5">
              <Headphones size={15} />
              We're Here to Help
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              How Can We <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Help You?</span>
            </h1>
            <p className="text-blue-200/80 text-sm sm:text-base max-w-xl mx-auto mb-8">
              Find answers to common questions or reach out to our support team.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search size={20} className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value) setActiveTopic(null);
                  setOpenFaq(null);
                }}
                placeholder="Search for help — e.g. cancel booking, refund, baggage..."
                className="w-full pl-12 sm:pl-14 pr-5 py-4 sm:py-5 bg-white rounded-2xl text-sm sm:text-base text-gray-900 placeholder-gray-400 outline-none shadow-2xl border-none focus:ring-4 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quick Help Topics */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 mb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {topics.map((topic, i) => {
            const isActive = activeTopic === topic.label;
            return (
              <motion.button
                key={topic.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                onClick={() => handleTopicClick(topic.label)}
                className={`bg-white rounded-2xl p-4 sm:p-5 shadow-sm border flex flex-col items-center gap-2.5 hover:shadow-md transition-all cursor-pointer group ${
                  isActive
                    ? 'border-blue-400 bg-blue-50 shadow-md shadow-blue-500/10'
                    : 'border-gray-100 hover:border-blue-200 hover:bg-blue-50/50'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-100'
                }`}>{topic.icon}</div>
                <span className={`text-xs sm:text-sm font-semibold transition-colors ${
                  isActive ? 'text-blue-700' : 'text-gray-700 group-hover:text-blue-700'
                }`}>{topic.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {/* FAQs */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {activeTopic ? `${activeTopic} Help` : 'Frequently Asked Questions'}
              </h2>
              {(activeTopic || searchQuery) && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all cursor-pointer border-none"
                >
                  <X size={14} />
                  Clear
                </button>
              )}
            </div>
            <p className="text-sm text-gray-500 mb-6">
              {activeTopic
                ? `${filteredFaqs.length} question${filteredFaqs.length !== 1 ? 's' : ''} about ${activeTopic.toLowerCase()}`
                : searchQuery
                  ? `${filteredFaqs.length} result${filteredFaqs.length !== 1 ? 's' : ''} for "${searchQuery}"`
                  : 'Quick answers to common questions'}
            </p>

            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => (
                <motion.div
                  key={`${faq.category}-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer bg-transparent border-none"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg border border-blue-100 shrink-0">{faq.category}</span>
                      <span className="text-sm sm:text-base font-semibold text-gray-800 truncate">{faq.q}</span>
                    </div>
                    <div className="shrink-0 text-gray-400">
                      {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="px-4 sm:px-5 pb-4 sm:pb-5"
                    >
                      <div className="pt-3 border-t border-gray-100">
                        <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {filteredFaqs.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                  <Search size={32} className="text-gray-300 mx-auto mb-3" />
                  <p className="font-semibold text-gray-700">No results found</p>
                  <p className="text-sm text-gray-400 mt-1">Try different keywords or contact our support team</p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Cards */}
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-2">Contact Us</h2>
            <p className="text-sm text-gray-500 mb-6">Reach out anytime</p>

            <div className="space-y-4">
              {contactOptions.map((option, i) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  onClick={() => handleContactClick(option.title)}
                  className={`bg-white rounded-2xl p-5 border shadow-sm hover:shadow-lg hover:border-blue-100 transition-all cursor-pointer group ${option.title === 'Call Us' ? '' : option.title === 'Email Us' ? '' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${option.color} rounded-xl flex items-center justify-center text-white shrink-0`}>
                      {option.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{option.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1.5">
                        <Clock size={10} />{option.desc}
                      </p>
                      {option.title === 'Live Chat' ? (
                        <button type="button" className="text-sm text-blue-600 font-semibold mt-2 group-hover:text-blue-700 transition-colors bg-transparent border-none cursor-pointer">
                          {option.detail}
                        </button>
                      ) : (
                        <p className="text-sm text-blue-600 font-semibold mt-2 group-hover:text-blue-700 transition-colors">{option.detail}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Office Hours */}
            <div className="mt-6 bg-blue-50 rounded-2xl p-5 border border-blue-100">
              <h4 className="font-bold text-blue-900 text-sm mb-3 flex items-center gap-2">
                <Clock size={15} />
                Office Hours
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Monday - Friday</span><span className="font-semibold text-gray-800">24 Hours</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Saturday</span><span className="font-semibold text-gray-800">6 AM - 10 PM</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Sunday</span><span className="font-semibold text-gray-800">8 AM - 8 PM</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Support;
