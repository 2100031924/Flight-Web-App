-- Migration: Add admin column to users
-- Run this SQL in your MySQL database

USE flight_booking;

-- Add is_admin column to users table
ALTER TABLE users ADD COLUMN is_admin BOOLEAN DEFAULT FALSE;

-- Set admin user (change email to your admin email)
UPDATE users SET is_admin = TRUE WHERE email = 'admin@skyvoyage.com';

-- Add status column to flights table
ALTER TABLE flights ADD COLUMN status VARCHAR(20) DEFAULT 'on_time';

-- Add status index for faster queries
ALTER TABLE bookings ADD INDEX idx_status (status);

SELECT 'Migration completed successfully!' AS message;




USE flight_booking;
  SHOW COLUMNS FROM users LIKE 'is_admin';
  SHOW COLUMNS FROM flights LIKE 'status';
