import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'New York, NY',
    rating: 5,
    text: 'Amazing experience! Found the cheapest flight to LA in seconds. The booking process was seamless and the customer service was outstanding.',
    avatar: 'SJ',
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'San Francisco, CA',
    rating: 5,
    text: 'Best flight booking platform I have ever used. The price comparison feature saved me over $200 on my round trip to Miami.',
    avatar: 'MC',
    color: 'from-purple-500 to-purple-700',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    location: 'Chicago, IL',
    rating: 4,
    text: 'Super easy to use and the deals are incredible. I have been using SkyVoyage for all my business trips. Highly recommended!',
    avatar: 'ER',
    color: 'from-emerald-500 to-emerald-700',
  },
];

function Reviews() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            What Our Customers Say
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-lg mx-auto leading-relaxed">
            Trusted by millions of travelers across the United States.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 lg:p-7 hover:shadow-lg hover:shadow-blue-500/5 hover:border-blue-100 transition-all duration-300 relative group"
            >
              <Quote size={28} className="text-blue-50 group-hover:text-blue-100 absolute top-5 right-5 transition-colors" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
                  />
                ))}
              </div>

              <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mb-6">"{review.text}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div className={`w-10 h-10 bg-gradient-to-br ${review.color} rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-md`}>
                  {review.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
