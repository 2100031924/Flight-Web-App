/**
 * Database Setup Script
 * Run this to create the database and tables
 */

const mysql = require('mysql2/promise');

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Hima@Vanth#2026!',
  multipleStatements: true
};

const createDatabaseSQL = `
-- Create database if not exists
CREATE DATABASE IF NOT EXISTS flight_booking;
USE flight_booking;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);

-- Flights Table
CREATE TABLE IF NOT EXISTS flights (
  id INT AUTO_INCREMENT PRIMARY KEY,
  airline VARCHAR(100) NOT NULL,
  flight_number VARCHAR(20) NOT NULL,
  source VARCHAR(100) NOT NULL,
  destination VARCHAR(100) NOT NULL,
  departure_time DATETIME NOT NULL,
  arrival_time DATETIME NOT NULL,
  duration VARCHAR(20) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  available_seats INT DEFAULT 100,
  status VARCHAR(20) DEFAULT 'on_time',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_source_dest (source, destination),
  INDEX idx_departure (departure_time)
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  flight_id INT NOT NULL,
  passengers INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  passenger_details JSON,
  booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'confirmed',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (flight_id) REFERENCES flights(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_flight_id (flight_id),
  INDEX idx_booking_date (booking_date)
);

-- Insert sample flights data
INSERT INTO flights (airline, flight_number, source, destination, departure_time, arrival_time, duration, price, available_seats, status) VALUES
('Delta Air Lines', 'DL123', 'New York', 'Los Angeles', '2026-03-15 08:00:00', '2026-03-15 11:30:00', '5h 30m', 299.99, 100, 'on_time'),
('Delta Air Lines', 'DL456', 'Los Angeles', 'New York', '2026-03-15 14:00:00', '2026-03-15 21:30:00', '5h 30m', 279.99, 100, 'on_time'),
('American Airlines', 'AA789', 'Chicago', 'Miami', '2026-03-16 09:00:00', '2026-03-16 13:00:00', '4h 00m', 189.99, 100, 'on_time'),
('American Airlines', 'AA101', 'Miami', 'Chicago', '2026-03-16 15:00:00', '2026-03-16 19:00:00', '4h 00m', 199.99, 100, 'on_time'),
('United Airlines', 'UA202', 'San Francisco', 'Seattle', '2026-03-17 07:00:00', '2026-03-17 09:00:00', '2h 00m', 149.99, 100, 'on_time'),
('United Airlines', 'UA303', 'Seattle', 'San Francisco', '2026-03-17 11:00:00', '2026-03-17 13:00:00', '2h 00m', 159.99, 100, 'on_time'),
('Southwest Airlines', 'WN404', 'Las Vegas', 'Denver', '2026-03-18 10:00:00', '2026-03-18 13:00:00', '3h 00m', 129.99, 100, 'on_time'),
('Southwest Airlines', 'WN505', 'Denver', 'Las Vegas', '2026-03-18 15:00:00', '2026-03-18 18:00:00', '3h 00m', 139.99, 100, 'on_time'),
('JetBlue Airways', 'B6126', 'Boston', 'Orlando', '2026-03-19 08:30:00', '2026-03-19 12:00:00', '3h 30m', 179.99, 100, 'on_time'),
('JetBlue Airways', 'B7137', 'Orlando', 'Boston', '2026-03-19 14:00:00', '2026-03-19 17:30:00', '3h 30m', 189.99, 100, 'on_time');

SELECT 'Database and tables created successfully!' AS message;
`;

async function setupDatabase() {
  let connection;

  try {
    console.log('Connecting to MySQL...');
    connection = await mysql.createConnection(dbConfig);

    console.log('Creating database and tables...');
    await connection.query(createDatabaseSQL);

    console.log('Database setup completed successfully!');
    console.log('');
    console.log('You can now start the backend server with:');
    console.log('  cd backend');
    console.log('  npm start');
    console.log('');
    console.log('API will be available at: http://localhost:5000');

  } catch (error) {
    console.error('Error setting up database:', error.message);
  } finally {
    if (connection) {
      await connection.end();
    }
    process.exit(0);
  }
}

// Run the setup
setupDatabase();
