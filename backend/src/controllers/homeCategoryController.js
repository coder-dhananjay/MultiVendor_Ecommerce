const HomeCategoryService = require('../services/HomeCategoryService');
const HomeService = require('../services/HomeService');

class HomeCategoryController {

    // Create Home Categories
    async createHomeCategories(req, res) {
        try {
            const homeCategories = req.body; 
            const categories = await HomeCategoryService.createCategories(homeCategories);
            const home = await HomeService.createHomePageData(categories);
            return res.status(202).json(home); // Send the created home data with 202 Accepted
        } catch (error) {
            return res.status(500).json({ message: error.message }); // Handle errors
        }
    }

    // Create Single Home Category
    async createHomeCategory(req, res) {
        try {
            const category = req.body;
            const created = await HomeCategoryService.createHomeCategory(category);
            return res.status(201).json(created);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    // Get All Home Categories
    async getHomeCategory(req, res) {
        try {
            const categories = await HomeCategoryService.getAllHomeCategories();
            return res.status(200).json(categories); // Send all categories with 200 OK
        } catch (error) {
            return res.status(500).json({ message: error.message }); // Handle errors
        }
    }

    // Get Home Page Data
    async getHomePageData(req, res) {
        try {
            const categories = await HomeCategoryService.getAllHomeCategories();
            const home = await HomeService.createHomePageData(categories);
            return res.status(200).json(home);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    // Update Home Category
    async updateHomeCategory(req, res) {
        try {
            const id = req.params.id; // Get ID from route params
            const homeCategory = req.body; // Get updated category from request body
            const updatedCategory = await HomeCategoryService.updateHomeCategory(homeCategory, id);
            return res.status(200).json(updatedCategory); // Send updated category with 200 OK
        } catch (error) {
            return res.status(500).json({ message: error.message }); // Handle errors
        }
    }

    // Delete Home Category
    async deleteHomeCategory(req, res) {
        try {
            const id = req.params.id;
            const deleted = await HomeCategoryService.deleteHomeCategory(id);
            return res.status(200).json(deleted);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new HomeCategoryController();
