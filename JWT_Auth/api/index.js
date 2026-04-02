// import express from "express"

const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");

app.use(express.json())

const users = [
    {
        id: "1",
        username: "john",
        password: "John0908",
        isAdmin: true,
    },
    {
        id: "2",
        username: "kalpna",
        password: "Kalpna123",
        isAdmin: false,
    },
];

const verify = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader) {
        const token = authHeader.split(" ")[1];

        jwt.verify(token, "mySecretKey", (err, user) => {
            if (err) {
                return res.status(403).json("Token is not valid!");
            }

            req.user = user;
            next();
        });
    } else {
        res.status(401).json("You are not authenticated!");
    }
};


app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    console.log("get user -----",req.body)

    const user = users.find(u => 
        u.username === username && u.password === password
    );

    if (user) {
        console.log(user);
        const accessToken = jwt.sign(
            { id: user.id, isAdmin: user.isAdmin },
            "mySecretKey",
            { expiresIn: "15m"}
        );

        res.json({
            username: user.username,
            isAdmin: user.isAdmin,
            accessToken,
        });

    } else {
        res.status(400).json("Username or password incorrect!");
    }
});

app.delete("/api/users/:userId",verify,(req,res)=>{
     if(req.user.id === req.params.userId || req.user.isAdmin){
       res.status(200).json("user has been deleted."); 
     } else {
        res.status(403).json("you are not allowed to delete this user!");
     }
})

app.listen(5000, () => console.log("backend server is running!"));