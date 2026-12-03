import express from "express";
import gameRouter from "./gameRouter.js";
import { Connection } from "./connect.js";

const app = express();

app.use(express.json());

app.use("/games",gameRouter);

Connection();

app.listen(process.env.PORT || 3000,()=>{

    console.log(`Server running on port ${process.env.PORT || 3000}`)
    
})