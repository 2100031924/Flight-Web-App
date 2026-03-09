import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Deals from './components/Deals';
import Destinations from './components/Destinations';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import FlightResults from './components/FlightResults';
import Hotels from './components/Hotels';
import CarRentals from './components/CarRentals';
import CarBooking from './components/CarBooking';
import HotelBooking from './components/HotelBooking';
import DealBooking from './components/DealBooking';
import FlightBooking from './components/FlightBooking';
import DestinationBooking from './components/DestinationBooking';
import DealsPage from './components/DealsPage';
import Support from './components/Support';
import Login from './components/Login';
import Signup from './components/Signup';
import TravelDeals from './components/TravelDeals';
import AirportInfo from './components/AirportInfo';
import UserProfile from './components/UserProfile';
import ChatbotSupport from './components/ChatbotSupport';
import { MessageCircle } from 'lucide-react';
import './App.css';

function HomePage() {
  return (
    <>
      <Hero />
      <Deals />
      <Destinations />
      <Reviews />
    </>
  );
}

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const [showChatbot, setShowChatbot] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);

  return (
    <div className="App">
      {!isAuthPage && (
        <Navbar
          onOpenProfile={() => setShowUserProfile(true)}
        />
      )}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/results" element={<FlightResults />} />
        <Route path="/flight-booking/:flightId" element={<FlightBooking />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotel-booking/:hotelId" element={<HotelBooking />} />
        <Route path="/car-rentals" element={<CarRentals />} />
        <Route path="/booking/:carId" element={<CarBooking />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/travel-deals" element={<TravelDeals />} />
        <Route path="/deal-booking/:dealId" element={<DealBooking />} />
        <Route path="/destination-booking/:destId" element={<DestinationBooking />} />
        <Route path="/support" element={<Support onOpenChatbot={() => setShowChatbot(true)} />} />
        <Route path="/airports" element={<AirportInfo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      {!isAuthPage && <Footer />}

      {/* Chatbot */}
      <ChatbotSupport isOpen={showChatbot} onClose={() => setShowChatbot(false)} />

      {/* Floating Chat Button */}
      {!isAuthPage && (
        <button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border-none"
        >
          <MessageCircle size={24} className="text-white" />
        </button>
      )}

      {/* User Profile Modal */}
      <UserProfile isOpen={showUserProfile} onClose={() => setShowUserProfile(false)} />
    </div>
  );
}

export default App;
