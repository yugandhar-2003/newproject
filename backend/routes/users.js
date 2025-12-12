
// backend/routes/users.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { getUserBookings } = require('../controllers/userController');

router.get('/:id/bookings', protect, getUserBookings);

module.exports = router;