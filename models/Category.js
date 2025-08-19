const mongoose = require("mongoose");

// Option Schema
const OptionSchema = new mongoose.Schema({
  option: { type: String, required: true },
  isCorrect: { type: Boolean, required: true },
});

// Quiz Question Schema
const QuizSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [OptionSchema], // Array of Option objects
});

// Category Schema
const CategorySchema = new mongoose.Schema({
  category: { type: String, required: true },
  title: { type: String, required: true, unique: true }, // ✅ Prevent duplicate titles
  description: { type: String },
  image: { type: String },
  quiz: [QuizSchema],
});

// Exporting the Category Model
const Category = mongoose.model("Category", CategorySchema);
module.exports = Category;
