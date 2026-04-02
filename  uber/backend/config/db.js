const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/uber");
        console.log("MongoDB Connected successfully");
    } catch (error) {
        console.error("DB Error:",error.message);
        process.exit(1)
    }
};

module.exports = connectDB;
