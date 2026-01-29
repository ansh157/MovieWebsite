//  import express and cors
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv'
// files
import connectDB from './config/db.js'
// route import 
import userRoutes from "./routes/userRoutes.js"

dotenv.config(); // dotenv configured

const PORT = process.env.PORT || 3000;

const app = express();
// config
// middlewares
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

connectDB();

app.use("/api/v1/user", userRoutes);

app.listen(PORT, ()=>{
    console.log(`server listening on PORT ${PORT}`);
});