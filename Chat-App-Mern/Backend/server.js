
import express from "express";
import { connectDb } from "./lib/db.js";
import { ENV } from "./lib/env.js";
import authRoutes from "./routes/authRoute.js"
import messageRoutes from "./routes/messageRoute.js"
import cookieParser from "cookie-parser";
import cors from "cors"
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = ENV.PORT || 5000;

//middleware
app.use(express.json());
app.use(cors({origin:ENV.CLINET_URL, credentials:true}));
app.use(cookieParser());
//Routes
app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)

//Database connected
connectDb();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});