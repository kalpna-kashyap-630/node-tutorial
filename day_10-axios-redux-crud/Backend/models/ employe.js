const mongoose = require("mongoose");

const employeSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
      profile:{
        type:String,
        required:true,
    },
      salary:{
        type:String,
        required:true,
    },

}, {timestamps: true});


module.exports = mongoose.model("employe", employeSchema);