import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import route from "./routes/userRoute.js"
import cors from "cors"
import errorHandler from "./error/errorHandling.js"
import AuthRouter from "./routes/AuthRouter.js"


const app = express();
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;

app.use("/api",route);
app.use("/auth", AuthRouter);

app.use(errorHandler);

mongoose.connect(MONGOURL)
.then (()=>{
    console.log("DB connected successfully.")
    app.listen(PORT,()=>{
        console.log(`server is running on port:${PORT}`)
    });
})
.catch((error)=> console.log(error));

