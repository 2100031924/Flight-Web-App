-- Flight Booking Database Schema
-- Run this SQL script in your MySQL database

-- Create database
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
    airline_code VARCHAR(10),
    flight_number VARCHAR(20),
    source VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    departure_time TIME NOT NULL,
    arrival_time TIME NOT NULL,
    duration VARCHAR(20),
    stops VARCHAR(50),
    stop_city VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    cabin VARCHAR(50) DEFAULT 'Economy',
    available_seats INT DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_route (source, destination),
    INDEX idx_price (price)
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    flight_id INT NOT NULL,
    passengers INT NOT NULL DEFAULT 1,
    total_price DECIMAL(10, 2) NOT NULL,
    passenger_details JSON,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
    payment_status ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
    payment_method VARCHAR(50),
    booking_reference VARCHAR(20) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (flight_id) REFERENCES flights(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_booking_date (booking_date),
    INDEX idx_status (status)
);

-- Hotel Bookings Table
CREATE TABLE IF NOT EXISTS hotel_bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    hotel_name VARCHAR(200) NOT NULL,
    hotel_location VARCHAR(200),
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    guests INT NOT NULL DEFAULT 1,
    rooms INT NOT NULL DEFAULT 1,
    total_price DECIMAL(10, 2) NOT NULL,
    guest_details JSON,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
    payment_status ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
    booking_reference VARCHAR(20) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_hotel_name (hotel_name)
);

-- Car Rentals Table
CREATE TABLE IF NOT EXISTS car_rentals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    car_name VARCHAR(200) NOT NULL,
    car_category VARCHAR(100),
    pickup_location VARCHAR(200) NOT NULL,
    dropoff_location VARCHAR(200),
    pickup_date DATE NOT NULL,
    dropoff_date DATE NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    driver_details JSON,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
    payment_status ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
    booking_reference VARCHAR(20) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_pickup_location (pickup_location)
);

-- Insert sample flight data
INSERT INTO flights (airline, airline_code, flight_number, source, destination, departure_time, arrival_time, duration, stops, price, cabin) VALUES
('Delta Air Lines', 'DL', 'DL123', 'New York (JFK)', 'Los Angeles (LAX)', '06:00:00', '09:15:00', '5h 15m', 'Non-stop', 189.00, 'Economy'),
('United Airlines', 'UA', 'UA456', 'New York (JFK)', 'Los Angeles (LAX)', '08:30:00', '12:45:00', '6h 15m', '1 Stop', 156.00, 'Economy'),
('American Airlines', 'AA', 'AA789', 'New York (JFK)', 'Los Angeles (LAX)', '10:00:00', '13:05:00', '5h 05m', 'Non-stop', 215.00, 'Economy'),
('JetBlue Airways', 'B6', 'B6128', 'New York (JFK)', 'Los Angeles (LAX)', '13:30:00', '16:50:00', '5h 20m', 'Non-stop', 175.00, 'Economy'),
('IndiGo', '6E', '6E101', 'Mumbai (BOM)', 'Delhi (DEL)', '07:30:00', '09:35:00', '2h 05m', 'Non-stop', 65.00, 'Economy'),
('Air India', 'AI', 'AI805', 'Mumbai (BOM)', 'Delhi (DEL)', '06:00:00', '08:10:00', '2h 10m', 'Non-stop', 85.00, 'Economy'),
('British Airways', 'BA', 'BA123', 'London (LHR)', 'Paris (CDG)', '07:00:00', '09:20:00', '1h 20m', 'Non-stop', 120.00, 'Economy'),
('Emirates', 'EK', 'EK510', 'Dubai (DXB)', 'Mumbai (BOM)', '08:00:00', '12:30:00', '3h 00m', 'Non-stop', 210.00, 'Economy');

-- Insert sample user (password: password123)
INSERT INTO users (name, email, password, phone) VALUES
('Test User', 'test@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+1234567890');

SELECT 'Database schema created successfully!' AS message;
