import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Paperclip, Mic, ChevronDown, ChevronUp, Phone, Mail, Clock, MapPin } from 'lucide-react';

const quickActions = [
  { label: 'Book a Flight', icon: '✈️', action: 'book' },
  { label: 'My Bookings', icon: '📋', action: 'bookings' },
  { label: 'Flight Status', icon: '📊', action: 'status' },
  { label: 'Baggage Info', icon: '💼', action: 'baggage' },
  { label: 'Cancel Booking', icon: '❌', action: 'cancel' },
  { label: 'Contact Support', icon: '📞', action: 'contact' },
];

const suggestedQuestions = [
  'How do I change my flight?',
  'What documents do I need?',
  'Can I get a refund?',
  'How to add baggage?',
  'Seat selection options?',
  'Check-in procedures?',
];

const faqResponses = {
  'change': "To change your flight, go to 'Manage Booking' in your account. You can modify dates, times, or destinations. Change fees may apply depending on your ticket type.",
  'documents': "You'll need a valid passport (6+ months validity), boarding pass, and any required visas. For domestic flights, a government-issued ID is sufficient.",
  'refund': "Refunds depend on your ticket type. Refundable tickets get full refunds. Non-refundable tickets receive travel credits minus any applicable fees.",
  'baggage': "You can add baggage through 'Manage Booking' or at the airport. Adding online is typically 20-30% cheaper than at the airport.",
  'seat': "Seat selection is available during booking or via 'Manage Booking'. Some airlines charge for seat selection while others include it in the fare.",
  'checkin': "Online check-in opens 24-48 hours before departure. You can check in via our app, website, or at the airport kiosk.",
};

const chatResponses = {
  greeting: "Hello! I'm SkyVoyage Assistant. How can I help you today?",
  default: "I understand you need help with that. Let me connect you with a human agent who can better assist you.",
  booking: "I'd be happy to help you book a flight! Please tell me your departure city, destination, and travel dates.",
  status: "To check your flight status, please provide your flight number (e.g., DL1234) or booking reference.",
  baggage: "I can help with baggage information. Which airline are you flying with?",
  cancel: "I'm sorry to hear you need to cancel. Please note that cancellation policies vary by ticket type. Would you like me to show you the cancellation options?",
  contact: "You can reach our support team at:\n• Phone: 1-800-SKY-VOYAGE (24/7)\n• Email: support@skyvoyage.com\n• Live Chat: Available on our app",
};

function ChatbotSupport({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: chatResponses.greeting, timestamp: new Date() },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [expandedFAQs, setExpandedFAQs] = useState({});

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputValue,
      timestamp: new Date(),
    };
    setMessages([...messages, userMessage]);
    setInputValue('');
    setShowQuickActions(false);

    // Simulate bot typing
    setIsTyping(true);
    setTimeout(() => {
      const response = generateResponse(inputValue);
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        text: response,
        timestamp: new Date(),
      };
      setMessages([...messages, userMessage, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickAction = (action) => {
    const actionText = quickActions.find(a => a.action === action)?.label || action;
    setInputValue(actionText);
    handleSend();
  };

  const handleSuggestedQuestion = (question) => {
    setInputValue(question);
    handleSend();
  };

  const generateResponse = (input) => {
    const lower = input.toLowerCase();

    if (lower.includes('book')) return chatResponses.booking;
    if (lower.includes('status')) return chatResponses.status;
    if (lower.includes('baggage')) return chatResponses.baggage;
    if (lower.includes('cancel')) return chatResponses.cancel;
    if (lower.includes('contact') || lower.includes('support')) return chatResponses.contact;
    if (lower.includes('change') || lower.includes('modify')) return faqResponses.change;
    if (lower.includes('document') || lower.includes('visa') || lower.includes('passport')) return faqResponses.documents;
    if (lower.includes('refund') || lower.includes('money back')) return faqResponses.refund;
    if (lower.includes('seat')) return faqResponses.seat;
    if (lower.includes('check')) return faqResponses.checkin;

    return chatResponses.default;
  };

  const toggleFAQ = (index) => {
    setExpandedFAQs(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-3rem)]"
        >
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[600px]">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">SkyVoyage Assistant</h3>
                  <p className="text-blue-100 text-xs">Online • Usually replies instantly</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      message.type === 'user' ? 'bg-blue-600' : 'bg-green-500'
                    }`}>
                      {message.type === 'user' ? (
                        <User size={14} className="text-white" />
                      ) : (
                        <Bot size={14} className="text-white" />
                      )}
                    </div>
                    <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white rounded-br-md'
                        : 'bg-white border border-gray-100 text-gray-800 rounded-bl-md'
                    }`}>
                      {message.text}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex gap-2 items-end">
                    <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center">
                      <Bot size={14} className="text-white" />
                    </div>
                    <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-md">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Quick Actions */}
              {showQuickActions && messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-2 gap-2"
                >
                  {quickActions.map((action) => (
                    <button
                      key={action.action}
                      onClick={() => handleQuickAction(action.action)}
                      className="flex items-center gap-2 px-3 py-2.5 bg-white border border-gray-100 hover:border-blue-200 hover:bg-blue-50 rounded-xl text-xs font-medium text-gray-700 transition-all"
                    >
                      <span>{action.icon}</span>
                      {action.label}
                    </button>
                  ))}
                </motion.div>
              )}

              {/* Suggested Questions */}
              {messages.length > 1 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-2"
                >
                  <p className="text-xs text-gray-500 font-medium">Common Questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.slice(0, 4).map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestedQuestion(question)}
                        className="px-3 py-1.5 bg-white border border-gray-200 hover:border-blue-300 rounded-full text-xs text-gray-600 transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                  <Paperclip size={18} className="text-gray-400" />
                </button>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 rounded-xl transition-colors"
                >
                  <Send size={18} className="text-white" />
                </button>
              </div>

              {/* Contact Options */}
              <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-gray-50">
                <button
                  type="button"
                  onClick={() => window.open('tel:1-800-759-86923')}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors cursor-pointer bg-transparent border-none"
                >
                  <Phone size={12} />
                  Call Support
                </button>
                <button
                  type="button"
                  onClick={() => window.open('mailto:support@skyvoyage.com')}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors cursor-pointer bg-transparent border-none"
                >
                  <Mail size={12} />
                  Email
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ChatbotSupport;
