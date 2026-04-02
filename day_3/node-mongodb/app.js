const express = require('express');
const app = express();

const userModel = require('./usermodel');

app.get('/', (req, res) => {
    res.send("hey");
})

app.get('/create', async(req, res) => {
let createduser =  await userModel.create({
    name: "suhani",
    email: "suhani@gmail.com",
    username: "sona"
   })
   res.send(createduser);
})

app.get('/read', async (req, res) => {
    let users = await userModel.find();
    res.send(users);
})

//find one
app.get('/readOne', async (req, res) => {
    let users = await userModel.findOne({username:"harsh"});
    res.send(users);
})

app.get('/update', async (req, res) => {
    let updateduser = await userModel.findOneAndUpdate({username:"harsh"}, {name: "Harshvardhan"},{new: true})
    res.send(updateduser);
})

app.get('/delete', async (req, res) => {
    let deleteusers = await userModel.findOneAndDelete({username:"harsh"});
    res.send(deleteusers);
})

app.listen(3000);