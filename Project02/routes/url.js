const URL = require("../models/url")
const {nanoid} = require("nanoid");
const express = require("express");
const urlRouter = express.Router();

urlRouter.get("/:shortId", async (req, res) => {
    const user = await URL.findOne({ shortCode: req.params.shortId });
    if(user){
       user.visitHistory.push(new Date());
       await user.save();
       res.redirect(user.url);
    } 
    else res.status(404).json({ msg: "URL not found" });
})

urlRouter.post("/", async (req, res) => {
    const body = req.body;
    const code = await nanoid(8);
    //console.log(url);
    await URL.create({
        url: body.url,
        shortCode: code
    })
    const allURL = await URL.find({});
    res.render("home", {
        shortCode: code, 
        allURL
    });
})

urlRouter.get("/analytics/:id", async (req, res) => {
    const user = await URL.findOne({ shortCode: req.params.id });
    if(!user) res.status(404).json({ msg: "URL not found" });
    //console.log(user.clicks);
    res.render("home", { clicks: user.visitHistory.length});
})

module.exports = {urlRouter};