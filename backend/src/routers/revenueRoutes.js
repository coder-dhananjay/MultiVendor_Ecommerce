// routes/revenueRoutes.js
const express = require('express');
const revenueController = require('../controllers/revenueController');
const sellerAuthMiddleware = require('../middlewares/sellerAuthMiddleware');


const router = express.Router();

// Define the route
router.get('/chart', sellerAuthMiddleware, revenueController.getRevenueChart);

module.exports = router;
