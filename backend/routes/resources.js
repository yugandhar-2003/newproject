// backend/routes/resources.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getResources,
  getResource,
  bookResource,
  cancelBooking,
  updateBooking,
  searchResources,
  filterResources,
  sortResources,
  deleteResource
} = require('../controllers/resourceController');

router.get('/', getResources);
router.get('/search', searchResources);
router.get('/filter', filterResources);
router.get('/sort', sortResources);
router.get('/:id', getResource);
router.post('/book', protect, bookResource);
router.put('/:id/cancel', protect, cancelBooking);
router.put('/:id/update', protect, updateBooking);
router.delete('/:id', protect, authorize('admin'), deleteResource);

module.exports = router;