const express = require("express");
const jwt = require("jsonwebtoken");
const userdata = require("../db/users");
const { v4: uuid } = require("uuid");




const signupHandler = (req, res) => {
    const { username, password } = req.body;
    const isUserPresent = userdata.users.some(user => user.username === username && user.password === password)

    if (isUserPresent) {
        res.status(422).json({
            message: "User is already Exist"
        })
    } else {
        const id = uuid();
        const newuser = { id, username, password };
        userdata.users.push(newuser);
        const token = jwt.sign({ id: username }, process.env.SECRET_KEY);
        res.json({
            message: `Sucess -Created new User--->${username}::${token}`
        })
    }
}


const loginHandler = (req, res) => {
    const { username, password } = req.body;
    const isUserVerified = userdata.users.some(user => user.username === username && user.password === password)
    if (isUserVerified) {
        const token = jwt.sign({ id: username }, process.env.SECRET_KEY);
        res.json({
            username, token,
            message: "User Verified"
        })
    } else {
        res.status(401).json({
            message: "Invalid Credentials"
        })
    }
}


module.exports = {
    loginHandler,
    signupHandler
};