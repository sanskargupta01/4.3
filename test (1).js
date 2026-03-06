const express = require("express");
const App = express();
const PORT = 3000;

const usermodel = require("./usermodule");
App.get("/", (req, res) => {
    res.send("Hello World");
});
App.get("/create", (req, res) => {
    const user = new usermodel({
        name: "Aryan",
        email: "aryan@example.com",
        password: "password123"
    });
    user.save();
    res.send("User created");
});
App.listen(PORT);