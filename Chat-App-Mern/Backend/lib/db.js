import mongoose from "mongoose"
import { ENV } from "./env.js";
export const connectDb = async () => {
    try {
        const {MONGO_URL} = ENV;
        if (!MONGO_URL) throw new Error("MONGO_URL is not set");
        await mongoose.connect(ENV.MONGO_URL);
        console.log("Database connected...");
    } catch (error) {
        console.log("Database not connected...",error)
        process.exit(1);
    }
}


