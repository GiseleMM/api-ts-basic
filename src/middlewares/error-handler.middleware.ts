import type { Request,Response,NextFunction } from "express";
import { AppError } from "../errors/app.error.js";
export async function errorHandlerMiddleware(error:Error,req:Request,res:Response,next:NextFunction) {
    console.log("error handler");
    if(error instanceof AppError)
    {
        return res.status(error.statusCode).json({ok:false,msg:error.message})
    }
    res.status(500).json({ok:false,msg:`Internal server error ${error.message}`});
}