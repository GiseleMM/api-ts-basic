import type { Request,Response,NextFunction  } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { BadRequestError } from "../errors/bad-request.error.js";
export async function register(req:Request,res:Response,next:NextFunction) {
    try {
        const {name,email,password}=req.body;
        if(!name || !email || !password)
        {
            // to do erro handler global and sub error
            // res.status(400).json({ok:false,msg:"Bad request, all fields are required"})
             return new BadRequestError(" All field are required");
        }
        const existing=await User.findOne({where:{email:email}});
        if(existing)
        {
            // res.status(400).json({ok:false,msg:"Bad request, email already register"});
            return new BadRequestError("Email already register");

        }

        const passwordHash=await bcrypt.hash(password,10);

        const user=await User.create({email,password:passwordHash,name});

        const token=jwt.sign({userId:user.id},"superSecret",{expiresIn:"1d"});

    } catch (error) {
        next(error);
    }
}
export async function login(req:Request,res:Response,next:NextFunction) {
    
}
export async function logout(req:Request,res:Response,next:NextFunction) {
    
}