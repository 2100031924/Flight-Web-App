/**
 * Test utilities and mocks
 */

// Mock user data
const mockUser = {
  id: 1,
  name: 'Test User',
  email: 'test@example.com',
  password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  phone: '+1234567890'
};

// Mock flight data
const mockFlight = {
  id: 1,
  airline: 'Delta Air Lines',
  airline_code: 'DL',
  flight_number: 'DL123',
  source: 'New York (JFK)',
  destination: 'Los Angeles (LAX)',
  departure_time: '06:00:00',
  arrival_time: '09:15:00',
  duration: '5h 15m',
  stops: 'Non-stop',
  price: 189.00,
  cabin: 'Economy',
  available_seats: 100
};

// Mock booking data
const mockBooking = {
  id: 1,
  user_id: 1,
  flight_id: 1,
  passengers: 2,
  total_price: 378.00,
  status: 'confirmed',
  payment_status: 'paid',
  booking_reference: 'BK123456'
};

module.exports = {
  mockUser,
  mockFlight,
  mockBooking
};
