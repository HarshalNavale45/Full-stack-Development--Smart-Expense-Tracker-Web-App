const express = require('express');
const router = express.Router();
const {
  getDashboardSummary,
  seedDashboardData,
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

// Secure all dashboard routes
router.use(protect);

router.get('/summary', getDashboardSummary);
router.post('/seed', seedDashboardData);

module.exports = router;
