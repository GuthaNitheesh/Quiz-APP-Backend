const express = require("express");
const quizzes = require("./db/quizzes");
const jwt=require("jsonwebtoken");
require("dotenv").config();
const cors = require("cors");
const connectToDb=require("./config/db");
const categoriesRouter = require("./router/categories.router");
const quizRouter=require("./router/quiz.router");
const userdata=require("./db/users");
const quizDataRouter=require("./router/quizdata.router");
const {loginRouter,signupRouter}=require("./router/auth.router");
const routeNotFound=require("./middleware/routenotfound");
const app = express();

// Use port from .env or default to 4000
const PORT = process.env.PORT || 4000;

app.use(cors()); // allow frontend requests
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json(quizzes)
});


app.use("/quizdata", quizDataRouter); 

app.use("/categories", categoriesRouter)
// Quiz data route
app.use("/quiz",quizRouter);

app.use("/auth/login",loginRouter);

app.use("/auth/signup",signupRouter);

app.use(routeNotFound);

app.listen(PORT, () => {
    console.log(`-------------Server Started on port ${PORT}---------------`);
});
