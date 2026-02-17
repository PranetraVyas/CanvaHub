import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/controllers/db";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.listen(process.env.PORT, ()=> 
        console.log("Server is running on port ", process.env.PORT)
);