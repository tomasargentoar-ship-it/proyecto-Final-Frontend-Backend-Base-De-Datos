import express from "express";
import gameRouter from "./gameRouter.js";
import { Connection } from "./connect.js";
import dotenv from "dotenv";

dotenv.config();

Connection();

const app = express();

app.use(express.json());

app.use("/games",gameRouter);

app.listen(process.env.PORT || 3000,()=>{

    console.log(`Server running on port ${process.env.PORT || 3000}`)
    
})