
// backend/controllers/resourceController.js
const Resource = require('../models/Resource');
const Booking = require('../models/Booking');

exports.getResources = async (req, res) => {
  try {
    const resources = await Resource.find({ available: true });
    res.status(200).json({ success: true, data: resources });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.status(200).json({ success: true, data: resource });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.bookResource = async (req, res) => {
  try {
    const { resourceId, startTime, endTime, purpose } = req.body;
    
    const resource = await Resource.findById(resourceId);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    
    // Check for conflicts
    const conflicts = await Booking.find({
      resource: resourceId,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { startTime: { $lt: endTime, $gte: startTime } },
        { endTime: { $gt: startTime, $lte: endTime } },
        { startTime: { $lte: startTime }, endTime: { $gte: endTime } }
      ]
    });
    
    if (conflicts.length > 0) {
      return res.status(400).json({ message: 'Time slot not available' });
    }
    
    const booking = await Booking.create({
      resource: resourceId,
      user: req.user._id,
      startTime,
      endTime,
      purpose
    });
    
    await booking.populate('resource');
    
    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    booking.status = 'cancelled';
    booking.updatedAt = Date.now();
    await booking.save();
    
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const { startTime, endTime, purpose } = req.body;
    
    if (startTime) booking.startTime = startTime;
    if (endTime) booking.endTime = endTime;
    if (purpose) booking.purpose = purpose;
    booking.updatedAt = Date.now();
    
    await booking.save();
    
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.searchResources = async (req, res) => {
  try {
    const { query } = req.query;
    const resources = await Resource.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { type: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    });
    res.status(200).json({ success: true, data: resources });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.filterResources = async (req, res) => {
  try {
    const { type, status } = req.query;
    const filter = {};
    
    if (type) filter.type = type;
    if (status === 'available') filter.available = true;
    if (status === 'unavailable') filter.available = false;
    
    const resources = await Resource.find(filter);
    res.status(200).json({ success: true, data: resources });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.sortResources = async (req, res) => {
  try {
    const { by } = req.query;
    let sortField = 'createdAt';
    
    if (by === 'name') sortField = 'name';
    if (by === 'capacity') sortField = 'capacity';
    
    const resources = await Resource.find().sort(sortField);
    res.status(200).json({ success: true, data: resources });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    
    res.status(200).json({ success: true, message: 'Resource deleted' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};