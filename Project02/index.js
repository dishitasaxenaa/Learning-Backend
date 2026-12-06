const express = require("express");
const path = require("path");
const connectMongoDB = require("./connection")
const {urlRouter} = require("./routes/url");
const { staticRouter } = require("./routes/staticRouter");
const { userRouter } = require("./routes/user");
const cookieParser = require("cookie-parser");
const { restrictToLoggedinUserOnly } = require("./middleware/auth");

const app = express();
const PORT = 5001;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

connectMongoDB("mongodb://127.0.0.1:27017/Project2");

app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

app.use("/url" , restrictToLoggedinUserOnly, urlRouter);
app.use("/", staticRouter);
app.use("/user", userRouter);

app.listen(PORT, () => {
    console.log("Server running on Port: ", PORT);
});