const Category = require("../models/Category"); // make sure path is correct

const quizDataController = async (req, res) => {
    const categories = req.body; // expecting an array of categories

    if (!Array.isArray(categories)) {
        return res.status(400).json({ message: "Please send an array of categories" });
    }

    try {
        // Insert all categories at once
        const savedCategories = await Category.insertMany(categories);
        res.status(201).json(savedCategories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = quizDataController;
