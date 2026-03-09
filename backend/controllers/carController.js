/**
 * Car Controller
 * Handles car rental-related operations
 */

const carsData = require('../data/cars');

// Get all cars
const getAllCars = (req, res) => {
  try {
    res.json({
      success: true,
      count: carsData.length,
      data: carsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get car by ID
const getCarById = (req, res) => {
  try {
    const car = carsData.find(c => c.id === parseInt(req.params.id));
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    res.json({
      success: true,
      data: car
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Search cars by location
const searchCars = (req, res) => {
  try {
    const { location, category } = req.query;
    let results = carsData;

    if (location) {
      results = results.filter(c =>
        c.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (category) {
      results = results.filter(c =>
        c.category.toLowerCase() === category.toLowerCase()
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
  getAllCars,
  getCarById,
  searchCars
};
