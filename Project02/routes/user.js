const express = require("express");
const User = require("../models/user")
const userRouter = express.Router();
const {v4: uuidv4} = require("uuid");
const {setUser} = require("../service/auth");

userRouter.get("/signup", async (req, res) => {
    res.render("signup");
});

userRouter.get("/login", async (req, res) => {
    res.render("login");
});

userRouter.post("/signup", async (req, res) => {
    const body = req.body;
    await User.create({
        name: body.name,
        username: body.username,
        email: body.email,
        password: body.password
    });
    return res.redirect("/user/login");
});

userRouter.post("/login", async (req, res) => {
    const body = req.body;
    const user = await User.findOne({
        username: body.username,
        password: body.password
    });
    if(!user) return res.render("login", {error_message : "Incorrect information"});
    const sessionId = uuidv4();
    setUser(sessionId, user);
    res.cookie("uid", sessionId);
    return res.redirect("/");
});

module.exports = { userRouter }