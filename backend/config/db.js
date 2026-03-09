/**
 * Database Configuration
 * Uses MySQL connection pooling for better performance
 */

const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Hima@Vanth#2026!',
  database: 'flight_booking',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Test the connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
  } else {
    console.log('Connected to MySQL database');
    connection.release();
  }
});

// Promise-based pool for async/await
const promisePool = pool.promise();

module.exports = {
  pool,
  promisePool
};
