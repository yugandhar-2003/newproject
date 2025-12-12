// backend/routes/analytics.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { getUsageAnalytics, getTopRooms } = require('../controllers/analyticsController');

router.get('/usage', protect, getUsageAnalytics);
router.get('/top-rooms', protect, getTopRooms);

module.exports = router;
