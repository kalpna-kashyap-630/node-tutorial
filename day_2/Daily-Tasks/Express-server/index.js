
const express = require("express");

const app = express();

app.use(express.json());

 app.get("/", (req, res) => {
  res.send("get all users");
 });

 app.post("/users", (req, res) =>{
  res.send("user created");
 });

 app.put("/users/:id", (req, res) => {
  res.send(`User ${req.params.id} updated`)
 });

 app.delete("/users/:id", (req, res) =>{
  res.send(`user ${req.params.id} deleted`);
 });

//app.listen(3000);

app.listen(3000, () => {
  console.log(`server running on http://localhost:3000`);
})
















