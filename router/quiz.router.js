// GET all quizzes from MongoDB
const express = require("express");
const quizRouter = express.Router();
const Category = require("../models/Category"); // MongoDB schema
const authVerify = require("../middleware/authverify");

quizRouter.route("/")
  .get( async (req, res) => {
    try {
      const categories = await Category.find(); // fetch all categories
      res.status(200).json(categories);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

module.exports = quizRouter;
