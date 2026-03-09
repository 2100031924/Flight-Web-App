import { motion } from 'framer-motion';
import { Shield, Clock, Headphones, Globe } from 'lucide-react';
import SearchCard from './SearchCard';

function Hero() {
  const badges = [
    { icon: <Shield size={16} />, text: 'Best Price Guarantee' },
    { icon: <Clock size={16} />, text: 'Free Cancellation' },
    { icon: <Headphones size={16} />, text: '24/7 Support' },
    { icon: <Globe size={16} />, text: '500+ Airlines' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=1920&q=80"
          alt="Airport"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-900/60 to-blue-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full text-white/90 text-xs sm:text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Trusted by 2M+ Travelers
          </motion.div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-5">
            Find & Book Your
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Perfect Flight
            </span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100/90 max-w-2xl mx-auto leading-relaxed px-4">
            Search hundreds of airlines and compare prices to find the best deal for your next adventure.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        >
          <SearchCard />
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mt-8 sm:mt-12 px-4"
        >
          {badges.map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full text-white/80 text-xs sm:text-sm"
            >
              <span className="text-amber-400">{badge.icon}</span>
              {badge.text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
