/**
 * Hotel Controller
 * Handles hotel-related operations
 */

const hotelsData = require('../data/hotels');

// Get all hotels
const getAllHotels = (req, res) => {
  try {
    res.json({
      success: true,
      count: hotelsData.length,
      data: hotelsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get hotel by ID
const getHotelById = (req, res) => {
  try {
    const hotel = hotelsData.find(h => h.id === parseInt(req.params.id));
    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }
    res.json({
      success: true,
      data: hotel
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Search hotels by location
const searchHotels = (req, res) => {
  try {
    const { location } = req.query;
    let results = hotelsData;

    if (location) {
      results = hotelsData.filter(h =>
        h.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    res.json({
      success: true,
      count: results.length,
      data: results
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
  getAllHotels,
  getHotelById,
  searchHotels
};
