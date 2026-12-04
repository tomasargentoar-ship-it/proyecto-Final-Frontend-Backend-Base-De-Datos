import { Request , Response , NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = (req: Request , res: Response , next: NextFunction )=>{
    
    try{

        const token = req.headers.authorization?.split(" ")[1];

        jwt.verify(token,process.env.JWT_SECRET as string);
      
        if(!token){

            return res.status(401).json({message:"No token provided"});

        }

    }

    catch(undefined){

        return res.status(401).json({message:"Invalid token"});

    }

}