import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, X, Search, Plane, MapPin, Calendar, Users, Volume2, Hotel, Car, Tag, Headphones, Globe } from 'lucide-react';

function VoiceSearch({ isOpen, onClose }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: '1 Adult',
  });
  const [detectedIntent, setDetectedIntent] = useState(null);
  const [error, setError] = useState('');
  const [permissionDenied, setPermissionDenied] = useState(false);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setTranscript('');
      setSearchData({ from: '', to: '', date: '', passengers: '1 Adult' });
      setDetectedIntent(null);
      setError('');
    }
  }, [isOpen]);

  // Check for Web Speech API support on mount
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Voice search is not supported in your browser. Please use Chrome or Edge.');
    }
  }, []);

  const startListening = () => {
    // Check if SpeechRecognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Voice search is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    // Stop any existing recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Ignore errors when stopping
      }
    }

    // Create new recognition instance
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setError('');
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptText = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptText;
        } else {
          interimTranscript += transcriptText;
        }
      }

      const resultText = finalTranscript || interimTranscript;
      setTranscript(resultText);
      parseVoiceCommand(resultText);
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed') {
        setPermissionDenied(true);
        setError('Microphone access denied. Please enable microphone permissions.');
      } else if (event.error === 'no-speech') {
        setError('No speech detected. Please try again.');
      } else {
        setError('Voice recognition error. Please try again.');
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (e) {
      setError('Failed to start voice recognition. Please try again.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Ignore errors when stopping
      }
      setIsListening(false);
    }
  };

  const parseVoiceCommand = (text) => {
    const lowerText = text.toLowerCase();

    // Detect page navigation intents
    const intentPatterns = {
      hotels: {
        keywords: ['hotel', 'hotels', 'accommodation', 'stay', 'room', 'resort', 'inn', 'lodge'],
        page: '/hotels',
        icon: <Hotel size={16} />
      },
      carRentals: {
        keywords: ['car rental', 'car rent', 'rent a car', 'car', 'vehicle', 'drive', 'auto'],
        page: '/car-rentals',
        icon: <Car size={16} />
      },
      deals: {
        keywords: ['deal', 'deals', 'discount', 'offer', 'cheap', 'budget', 'sale', 'promo'],
        page: '/deals',
        icon: <Tag size={16} />
      },
      travelDeals: {
        keywords: ['travel deal', 'vacation package', 'package', 'all inclusive', 'trip deal'],
        page: '/travel-deals',
        icon: <Tag size={16} />
      },
      airports: {
        keywords: ['airport', 'airports', 'nearby airport', 'closest airport'],
        page: '/airports',
        icon: <Globe size={16} />
      },
      support: {
        keywords: ['support', 'help', 'contact', 'customer service', 'assistant', 'chat'],
        page: '/support',
        icon: <Headphones size={16} />
      },
      flights: {
        keywords: ['flight', 'flights', 'fly', 'airplane', 'airline', 'ticket'],
        page: '/',
        icon: <Plane size={16} />
      }
    };

    // Check for page navigation intent first
    for (const [intent, data] of Object.entries(intentPatterns)) {
      for (const keyword of data.keywords) {
        if (lowerText.includes(keyword)) {
          setDetectedIntent({ ...data, label: keyword.charAt(0).toUpperCase() + keyword.slice(1) });
          return;
        }
      }
    }

    // Common city/airport patterns
    const cities = [
      'new york', 'los angeles', 'chicago', 'miami', 'dallas', 'san francisco',
      'seattle', 'las vegas', 'atlanta', 'boston', 'denver', 'orlando',
      'phoenix', 'houston', 'portland', 'detroit', 'minneapolis', 'philadelphia',
      'london', 'paris', 'tokyo', 'dubai', 'singapore', 'sydney', 'rome',
      'barcelona', 'amsterdam', 'berlin', 'toronto', 'vancouver', 'montreal',
      'mexico city', 'cancun', 'london uk'
    ];

    // Find "from" city
    const fromPatterns = ['from', 'leaving from', 'departing from', 'origin', 'start from', 'begin from'];
    let fromCity = '';

    for (const pattern of fromPatterns) {
      const index = lowerText.indexOf(pattern);
      if (index !== -1) {
        const afterPattern = lowerText.substring(index + pattern.length);
        for (const city of cities) {
          if (afterPattern.includes(city)) {
            fromCity = city.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            break;
          }
        }
        if (fromCity) break;
      }
    }

    // Find "to" city
    const toPatterns = ['to', 'going to', 'destination', 'arriving at', 'land in', 'travel to'];
    let toCity = '';

    for (const pattern of toPatterns) {
      const index = lowerText.indexOf(pattern);
      if (index !== -1) {
        const afterPattern = lowerText.substring(index + pattern.length);
        for (const city of cities) {
          if (afterPattern.includes(city)) {
            toCity = city.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            break;
          }
        }
        if (toCity) break;
      }
    }

    // If only "to" city is mentioned without "from", default to home location
    if (toCity && !fromCity) {
      fromCity = 'New York';
    }

    // Find date patterns
    let date = '';
    const today = new Date();

    if (lowerText.includes('today')) {
      date = today.toISOString().split('T')[0];
    } else if (lowerText.includes('tomorrow')) {
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      date = tomorrow.toISOString().split('T')[0];
    } else if (lowerText.includes('next week')) {
      const nextWeek = new Date(today);
      nextWeek.setDate(nextWeek.getDate() + 7);
      date = nextWeek.toISOString().split('T')[0];
    }

    // Find passengers
    let passengers = '1 Adult';
    if (lowerText.includes('two') || lowerText.includes('2') || lowerText.includes('pair')) {
      passengers = '2 Adults';
    } else if (lowerText.includes('three') || lowerText.includes('3')) {
      passengers = '3 Adults';
    } else if (lowerText.includes('four') || lowerText.includes('4')) {
      passengers = '4 Adults';
    } else if (lowerText.includes('five') || lowerText.includes('5')) {
      passengers = '5 Adults';
    }

    setSearchData({
      from: fromCity,
      to: toCity,
      date,
      passengers,
    });
    setDetectedIntent({ page: '/results', label: 'Flight Search', icon: <Plane size={16} /> });
  };

  const handleSearch = () => {
    if (detectedIntent) {
      // Navigate to the detected page
      if (detectedIntent.page === '/results') {
        // For flight search, navigate to results with query params
        const params = new URLSearchParams();
        if (searchData.from) params.set('from', searchData.from);
        if (searchData.to) params.set('to', searchData.to);
        if (searchData.date) params.set('date', searchData.date);
        if (searchData.passengers) params.set('passengers', searchData.passengers);
        navigate(`/results?${params.toString()}`);
      } else {
        navigate(detectedIntent.page);
      }
      onClose();
      return;
    }

    // Default: if no specific intent but have search data, go to results
    if (searchData.from || searchData.to) {
      const params = new URLSearchParams();
      if (searchData.from) params.set('from', searchData.from);
      if (searchData.to) params.set('to', searchData.to);
      if (searchData.date) params.set('date', searchData.date);
      if (searchData.passengers) params.set('passengers', searchData.passengers);
      navigate(`/results?${params.toString()}`);
      onClose();
      return;
    }

    setError('Please specify what you want to search for');
  };

  const speakTranscript = () => {
    if (transcript && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(transcript);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Mic size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Voice Search</h3>
                  <p className="text-blue-100 text-xs">Speak your search</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl">
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Microphone Button */}
              <div className="flex flex-col items-center mb-6">
                <motion.button
                  onClick={isListening ? stopListening : startListening}
                  whileTap={{ scale: 0.95 }}
                  className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                    isListening
                      ? 'bg-red-500 shadow-lg shadow-red-500/30 animate-pulse'
                      : 'bg-blue-600 shadow-lg shadow-blue-500/30 hover:bg-blue-700'
                  }`}
                >
                  {isListening ? (
                    <MicOff size={32} className="text-white" />
                  ) : (
                    <Mic size={32} className="text-white" />
                  )}
                </motion.button>
                <p className="mt-4 text-sm font-medium text-gray-600">
                  {isListening ? 'Listening... Tap to stop' : 'Tap to speak'}
                </p>
              </div>

              {/* Transcript */}
              {transcript && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-50 rounded-xl p-4 mb-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-gray-500">Recognized:</p>
                    <button onClick={speakTranscript} className="p-1 hover:bg-gray-200 rounded">
                      <Volume2 size={14} className="text-gray-400" />
                    </button>
                  </div>
                  <p className="text-gray-800">{transcript}</p>
                </motion.div>
              )}

              {/* Detected Intent */}
              {detectedIntent && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-4 border border-blue-100"
                >
                  <p className="text-xs font-semibold text-blue-600 mb-2">Detected Action:</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                      {detectedIntent.icon}
                    </div>
                    <span className="text-gray-800 font-medium">{detectedIntent.label}</span>
                  </div>
                </motion.div>
              )}

              {/* Parsed Search Data */}
              {(searchData.from || searchData.to || searchData.date) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blue-50 rounded-xl p-4 mb-4"
                >
                  <p className="text-xs font-semibold text-blue-600 mb-2">Flight Details:</p>
                  <div className="space-y-2">
                    {searchData.from && (
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={14} className="text-blue-500" />
                        <span>From: <strong>{searchData.from}</strong></span>
                      </div>
                    )}
                    {searchData.to && (
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={14} className="text-green-500" />
                        <span>To: <strong>{searchData.to}</strong></span>
                      </div>
                    )}
                    {searchData.date && (
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={14} className="text-purple-500" />
                        <span>Date: <strong>{searchData.date}</strong></span>
                      </div>
                    )}
                    {searchData.passengers && (
                      <div className="flex items-center gap-2 text-sm">
                        <Users size={14} className="text-orange-500" />
                        <span>Passengers: <strong>{searchData.passengers}</strong></span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {/* Example Commands */}
              {!isListening && !transcript && (
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-3">Try saying:</p>
                  <div className="flex flex-col gap-2">
                    {[
                      { text: 'Book flight from New York to Miami', intent: 'flights' },
                      { text: 'Find hotels in Los Angeles', intent: 'hotels' },
                      { text: 'I need a car rental', intent: 'carRentals' },
                      { text: 'Show me flight deals', intent: 'deals' },
                      { text: 'Find airports near me', intent: 'airports' },
                      { text: 'Contact support', intent: 'support' },
                    ].map((example, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setTranscript(example.text);
                          parseVoiceCommand(example.text);
                        }}
                        className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs text-gray-600 transition-colors text-left"
                      >
                        "{example.text}"
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer border-none"
              >
                Cancel
              </button>
              <button
                onClick={handleSearch}
                disabled={!searchData.from && !searchData.to && !detectedIntent}
                className="flex-1 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                <Search size={16} />
                Search
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default VoiceSearch;
