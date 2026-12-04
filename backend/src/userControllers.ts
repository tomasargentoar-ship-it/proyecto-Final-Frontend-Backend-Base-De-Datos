import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { sendResponse } from "./response";
import { userModel} from "./userModel";


export const registerUser = async (req: Request, res: Response) => {
    
    try{

        bcrypt.hash(req.body.password,10,async (err,hash)=>{
            userModel.create({
                Name:req.body.Name,
                Email:req.body.Email,
                password:hash
            })
        })

        const registraUser = await userModel.create(req.body);

    if(!registraUser.Name || !registraUser.Email || !registraUser.password){
        
        return sendResponse(res,400,false,"All fields are required",null);
        
    }

    if(registraUser.password.length < 6){

        return sendResponse(res,400,false,"Password must be at least 6 characters long",null);

    }

    if(!registraUser.Email.includes("@")){

        return sendResponse(res,400,false,"Please enter a valid email address",null);
    
    }

    if(!registraUser.Name.match(/^[a-zA-Z]+$/)){

        return sendResponse(res,400,false,"Please enter a valid name",null);

    }

    if(registraUser.Name.length < 3){

        return sendResponse(res,400,false,"Name must be at least 3 characters long",null);

    }
        
        const existingUser = await userModel.findOne({Email:req.body.Email})

    if (existingUser){

        return sendResponse(res,400,false,"Email already exists",null);

    }

     

    else{

        sendResponse(res,201,true,"User is created",registraUser);

        }

    }

    catch(error){

        sendResponse(res,400,false,"Error creating user",error);

    }

}

export const loginUser = async ( req: Request, res: Response ) => {

    try{

    const logeaUser = await userModel.findOne({Email:req.body.Email});

    if(!logeaUser){

        return sendResponse(res,404,false,"User not found",null);

    }

    if(!logeaUser.password){

        return sendResponse(res,400,false,"Invalid password",null);

    }

    if(!logeaUser.Email){

        return sendResponse(res,400,false,"Invalid email",null);

    }

    if(!logeaUser.Email || !logeaUser.password){

        return sendResponse(res,400,false,"Need credentials",null);

    }

}

    catch(error){

        sendResponse(res,400,false,"Error logging in user",error);

    }

}