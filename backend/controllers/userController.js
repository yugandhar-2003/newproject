
// backend/controllers/userController.js
const Booking = require('../models/Booking');

exports.getUserBookings = async (req, res) => {
  try {
    if (req.params.id !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const bookings = await Booking.find({ user: req.params.id })
      .populate('resource')
      .sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};