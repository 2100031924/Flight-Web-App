import { useState } from 'react';
import { Plane, Facebook, Twitter, Instagram, Linkedin, Check, Loader2 } from 'lucide-react';

function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate subscription
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
    }, 1000);
  };

  const socialLinks = [
    { icon: <Facebook size={16} />, label: 'Facebook', url: 'https://www.facebook.com' },
    { icon: <Twitter size={16} />, label: 'Twitter', url: 'https://www.x.com' },
    { icon: <Instagram size={16} />, label: 'Instagram', url: 'https://www.instagram.com' },
    { icon: <Linkedin size={16} />, label: 'LinkedIn', url: 'https://www.linkedin.com' },
  ];

  const footerLinks = [
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Press', 'Blog'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'FAQs', 'Cancellation Policy'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
    },
  ];

  return (
    <footer className="bg-gray-900">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">Ready for your next adventure?</h3>
              <p className="text-blue-200 text-sm sm:text-base">Sign up for exclusive deals and save up to 50% on flights.</p>
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 px-4 py-3 bg-green-500/20 border border-green-500/30 rounded-xl text-green-400 text-sm font-medium">
                  <Check size={16} />
                  Thanks for subscribing!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-3 w-full sm:w-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 sm:w-64 px-4 py-3 rounded-xl bg-white/15 border border-white/20 text-white placeholder-blue-200/60 text-sm outline-none focus:border-white/40 focus:bg-white/20 transition-all"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-5 sm:px-6 py-3 bg-amber-400 hover:bg-amber-500 text-blue-900 font-bold text-sm rounded-xl cursor-pointer border-none transition-all shadow-lg shadow-amber-500/25 shrink-0 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {loading ? <Loader2 size={16} className="animate-spin" /> : 'Subscribe'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <Plane size={18} className="text-white -rotate-45" />
              </div>
              <span className="text-lg font-bold text-white">SkyVoyage</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Your trusted partner for finding the best flight deals across the United States and beyond.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-all duration-200 text-gray-400 hover:text-white"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">{section.title}</h4>
              <ul className="space-y-2.5 list-none p-0">
                {section.links.map((item) => (
                  <li key={item}>
                    <button type="button" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer bg-transparent border-none text-left">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-gray-500">
              © 2026 SkyVoyage. All rights reserved.
            </p>
            <div className="flex items-center gap-2 sm:gap-3">
              {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((method) => (
                <span key={method} className="text-[10px] sm:text-xs bg-gray-800 px-2.5 sm:px-3 py-1.5 rounded-lg text-gray-400 font-medium border border-gray-750">
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
