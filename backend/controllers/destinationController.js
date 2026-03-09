/**
 * Destination Controller
 * Handles destination-related operations
 */

const destinationsData = require('../data/destinations');

// Get all destinations
const getAllDestinations = (req, res) => {
  try {
    res.json({
      success: true,
      count: destinationsData.length,
      data: destinationsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get destination by ID
const getDestinationById = (req, res) => {
  try {
    const destination = destinationsData.find(d => d.id === parseInt(req.params.id));
    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }
    res.json({
      success: true,
      data: destination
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
  getAllDestinations,
  getDestinationById
};
