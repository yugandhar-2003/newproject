
// backend/controllers/analyticsController.js
const Booking = require('../models/Booking');
const Resource = require('../models/Resource');

exports.getUsageAnalytics = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('resource')
      .sort({ createdAt: -1 });
    
    // Group by date
    const usageByDate = {};
    bookings.forEach(booking => {
      const date = booking.createdAt.toISOString().split('T')[0];
      usageByDate[date] = (usageByDate[date] || 0) + 1;
    });
    
    const chartData = Object.keys(usageByDate).map(date => ({
      date,
      bookings: usageByDate[date]
    }));
    
    // Status breakdown
    const statusBreakdown = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    // Type breakdown
    const typeBreakdown = await Booking.aggregate([
      { $lookup: { from: 'resources', localField: 'resource', foreignField: '_id', as: 'resourceData' } },
      { $unwind: '$resourceData' },
      { $group: { _id: '$resourceData.type', count: { $sum: 1 } } }
    ]);
    
    res.status(200).json({
      success: true,
      data: {
        chartData,
        statusBreakdown,
        typeBreakdown,
        totalBookings: bookings.length
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getTopRooms = async (req, res) => {
  try {
    const topRooms = await Booking.aggregate([
      { $group: { _id: '$resource', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      { $lookup: { from: 'resources', localField: '_id', foreignField: '_id', as: 'resource' } },
      { $unwind: '$resource' }
    ]);
    
    res.status(200).json({ success: true, data: topRooms });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
