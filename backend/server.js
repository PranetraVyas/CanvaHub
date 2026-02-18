import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/controllers/db.js";
import errorHandler from "./src/middleware/errorHandler.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(errorHandler)

app.listen(process.env.PORT, ()=> 
        console.log("Server is running on port ", process.env.PORT)
);