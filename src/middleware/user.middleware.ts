import { Request, Response, NextFunction } from "express";
import {validateEmail,validateName} from "../validators/user.validators"

export const createUserMiddleware = (req:Request, res:Response,next:NextFunction)=>{

    if (!req.body || Object.keys(req.body).length === 0){
        return res.status(400).json({
            reason : "No data provided" });
    }

    const { name , email} = req.body;


    if (!email || !validateEmail(email) ){
        return res.status(400).json(
            {
                reason:"Please provide a valid email"
            }
        )
    } else if (!name || !validateName(name)){
        return res.status(400).json(
            {
                reason:"Please provide a valid name"
            }
        )
    } else {
        next();
    }


}