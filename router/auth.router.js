const express = require("express");
const {loginHandler,signupHandler}=require("../controllers/authController");



const loginRouter=express.Router();
const signupRouter=express.Router();

signupRouter.route("/")
   .post(signupHandler);

loginRouter.route("/")
    .post(loginHandler);


module.exports={loginRouter,signupRouter};