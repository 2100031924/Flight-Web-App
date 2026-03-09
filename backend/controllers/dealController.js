/**
 * Deal Controller
 * Handles deal-related operations
 */

const dealsData = require('../data/deals');

// Get all deals
const getAllDeals = (req, res) => {
  try {
    res.json({
      success: true,
      count: dealsData.length,
      data: dealsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get deal by ID
const getDealById = (req, res) => {
  try {
    const deal = dealsData.find(d => d.id === parseInt(req.params.id));
    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }
    res.json({
      success: true,
      data: deal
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
  getAllDeals,
  getDealById
};
