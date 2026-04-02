const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
      driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "driver",
        default: null
    },
   pickup: String,
   drop: String,
   status: {
    type: String,
    enum: ["pending", "accepted", "completed"],
    default: "pending"
   }
    
}, {timestamps: true} );


module.exports = mongoose.model("Ride",rideSchema);