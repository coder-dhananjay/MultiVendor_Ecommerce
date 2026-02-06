const express = require('express');
const homeCategoryController = require('../controllers/homeCategoryController');

const router = express.Router();

// Define routes
router.post('/categories',   homeCategoryController.createHomeCategories)
router.post('/home-category',   homeCategoryController.createHomeCategory)
router.get('/home-category',   homeCategoryController.getHomeCategory)
router.patch('/home-category/:id',   homeCategoryController.updateHomeCategory)
router.delete('/home-category/:id',   homeCategoryController.deleteHomeCategory)

module.exports = router;
