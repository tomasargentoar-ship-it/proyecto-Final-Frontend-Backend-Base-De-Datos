
import { Schema , model } from "mongoose";
import { any } from "zod";

interface User{

Name: string;

Email: string;

password: string;

}

export const userSchema = new Schema<User>({

    Name:{type: String,required:true},

    Email:{type: String,required:true,unique:true},

    password:{type: String,required:true}

})

export const userModel = model<User>("User", userSchema)