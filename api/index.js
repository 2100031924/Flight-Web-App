import mysql from 'mysql2/promise';

let pool = null;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'flight_booking',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
  }
  return pool;
}

export default async function handler(req, res) {
  const { method, url } = req;

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const pool = getPool();

    // Route handling
    const path = url.split('?')[0];

    // Health check
    if (path === '/api/health') {
      return res.status(200).json({
        success: true,
        message: 'Flight Booking API is running',
        timestamp: new Date().toISOString()
      });
    }

    // Flights API
    if (path === '/api/flights' || path.startsWith('/api/flights/')) {
      if (method === 'GET') {
        const [rows] = await pool.query('SELECT * FROM flights');
        return res.status(200).json({ success: true, data: rows });
      }
    }

    // Auth API - Register
    if (path === '/api/auth/register' && method === 'POST') {
      const { name, email, password } = req.body;
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash(password, 10);

      try {
        const [result] = await pool.query(
          'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
          [name, email, hashedPassword]
        );
        return res.status(201).json({
          success: true,
          message: 'User registered successfully',
          data: { id: result.insertId, name, email }
        });
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ success: false, message: 'Email already exists' });
        }
        throw err;
      }
    }

    // Auth API - Login
    if (path === '/api/auth/login' && method === 'POST') {
      const { email, password } = req.body;
      const bcrypt = require('bcryptjs');

      const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);

      if (users.length === 0) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      const user = users[0];
      const isValid = await bcrypt.compare(password, user.password);

      if (!isValid) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      const jwt = require('jsonwebtoken');
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET || 'default-secret',
        { expiresIn: '7d' }
      );

      return res.status(200).json({
        success: true,
        data: { token, user: { id: user.id, name: user.name, email: user.email } }
      });
    }

    // Bookings API
    if (path === '/api/bookings' && method === 'POST') {
      const { user_id, flight_id, passengers, total_price, passenger_details } = req.body;

      const bookingRef = 'BK' + Date.now().toString(36).toUpperCase();

      const [result] = await pool.query(
        `INSERT INTO bookings (user_id, flight_id, passengers, total_price, passenger_details, booking_reference)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [user_id, flight_id, passengers, total_price, JSON.stringify(passenger_details), bookingRef]
      );

      return res.status(201).json({
        success: true,
        data: { id: result.insertId, booking_reference: bookingRef }
      });
    }

    // Get bookings by user
    if (path.startsWith('/api/bookings/user/') && method === 'GET') {
      const userId = path.split('/').pop();
      const [rows] = await pool.query(
        'SELECT * FROM bookings WHERE user_id = ? ORDER BY booking_date DESC',
        [userId]
      );
      return res.status(200).json({ success: true, data: rows });
    }

    // Hotels API
    if (path === '/api/hotels' || path.startsWith('/api/hotels/')) {
      if (method === 'GET') {
        // Return sample hotel data since no hotels table
        const hotels = [
          { id: 1, name: 'Grand Plaza Hotel', location: 'New York', price: 199, rating: 4.5 },
          { id: 2, name: 'Seaside Resort', location: 'Miami', price: 249, rating: 4.8 },
          { id: 3, name: 'Mountain View Lodge', location: 'Denver', price: 179, rating: 4.3 }
        ];
        return res.status(200).json({ success: true, data: hotels });
      }
    }

    // Cars API
    if (path === '/api/cars' || path.startsWith('/api/cars/')) {
      if (method === 'GET') {
        const cars = [
          { id: 1, name: 'Toyota Camry', category: 'Sedan', price: 49, seats: 5 },
          { id: 2, name: 'Honda CR-V', category: 'SUV', price: 69, seats: 5 },
          { id: 3, name: 'Tesla Model 3', category: 'Electric', price: 89, seats: 5 }
        ];
        return res.status(200).json({ success: true, data: cars });
      }
    }

    // Deals API
    if (path === '/api/deals' || path.startsWith('/api/deals/')) {
      if (method === 'GET') {
        const deals = [
          { id: 1, title: 'Summer Vacation Deal', destination: 'Bali', discount: 30, originalPrice: 999, discountedPrice: 699 },
          { id: 2, title: 'Weekend Escape', destination: 'Las Vegas', discount: 25, originalPrice: 599, discountedPrice: 449 }
        ];
        return res.status(200).json({ success: true, data: deals });
      }
    }

    // Destinations API
    if (path === '/api/destinations' || path.startsWith('/api/destinations/')) {
      if (method === 'GET') {
        const destinations = [
          { id: 1, name: 'Paris', country: 'France', description: 'City of Lights', image: 'paris.jpg' },
          { id: 2, name: 'Tokyo', country: 'Japan', description: 'Modern Metropolis', image: 'tokyo.jpg' },
          { id: 3, name: 'New York', country: 'USA', description: 'The Big Apple', image: 'newyork.jpg' }
        ];
        return res.status(200).json({ success: true, data: destinations });
      }
    }

    // Payment API (Stripe)
    if (path === '/api/payments/create-intent' && method === 'POST') {
      const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
      const { amount } = req.body;

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: 'usd'
      });

      return res.status(200).json({
        success: true,
        data: { clientSecret: paymentIntent.client_secret }
      });
    }

    // 404
    return res.status(404).json({ success: false, message: 'Route not found' });

  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error', error: error.message });
  }
}
