const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
    name: String,
    socketId:String,
    isAvailable: {
        type : Boolean,
        default : true
    },
    location: {
        lat: Number,
        lng: Number
    }
},{timestamps:true});

module.exports = mongoose.model("Driver", driverSchema);