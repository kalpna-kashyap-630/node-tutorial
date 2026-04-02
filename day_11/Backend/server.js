require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");



const app = express();

//middleware 
 app.use(cors());
app.use(express.json());

// //routes
const EmployeeRoutes = require('./routes/employeRoutes');
//api
app.use('/api/employee',EmployeeRoutes);


//connect to mongoDb
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDb Connected"))
.catch(err => console.log(err));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`aerver running on port ${PORT}`));