/**
 * Flight Controller
 * Handles flight-related operations
 */

const flightsData = require('../data/flights');

// Get all flights
const getAllFlights = (req, res) => {
  try {
    res.json({
      success: true,
      count: flightsData.length,
      flights: flightsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Search flights
const searchFlights = (req, res) => {
  try {
    const { source, destination, date } = req.query;

    if (!source || !destination) {
      return res.status(400).json({
        success: false,
        message: 'Please provide source and destination'
      });
    }

    let results = flightsData;

    // Filter by source
    if (source) {
      results = results.filter(f =>
        f.from.toLowerCase().includes(source.toLowerCase()) ||
        f.from.toLowerCase().replace(/[()]/g, '').includes(source.toLowerCase())
      );
    }

    // Filter by destination
    if (destination) {
      results = results.filter(f =>
        f.to.toLowerCase().includes(destination.toLowerCase()) ||
        f.to.toLowerCase().replace(/[()]/g, '').includes(destination.toLowerCase())
      );
    }

    res.json({
      success: true,
      count: results.length,
      flights: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get single flight
const getFlight = (req, res) => {
  try {
    const flight = flightsData.find(f => f.id === parseInt(req.params.id));
    if (!flight) {
      return res.status(404).json({
        success: false,
        message: 'Flight not found'
      });
    }
    res.json({
      success: true,
      flight
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get available flights
const getAvailableFlights = (req, res) => {
  try {
    res.json({
      success: true,
      count: flightsData.length,
      flights: flightsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  getAllFlights,
  searchFlights,
  getFlight,
  getAvailableFlights
};
