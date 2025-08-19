const express = require("express");
const quizDataRouter = express.Router();
const Category = require("../models/Category"); // import your schema
const quizDataController = require("../controllers/quizDataController");

// Using .route() syntax to define POST
quizDataRouter.route("/")
    .post(quizDataController);

module.exports = quizDataRouter;
