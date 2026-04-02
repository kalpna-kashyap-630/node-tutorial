 
const express = require('express');
const cors = require('cors');
require ('dotenv').config();



//middleware
const app = express();
app.use(express.json());
app.use(cors());


//routes
const StudentRoutes = require('./routes/StudentRoutes');
//api
app.use('/api/students',StudentRoutes);

//mongoDb Connection - 

const mongoose = require('mongoose');

const mongo_url = process.env.MONGO_URL;
mongoose.connect(mongo_url)
.then(()=>{
    console.log("MongoDB Connected...");
}).catch((err)=>{
    console.log("MongoDB Connection Error:", err);
})

//server running
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on  ${PORT}`);
})


module.exports = app;
