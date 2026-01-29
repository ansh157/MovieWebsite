// async handler is nothing but auniversal try catch it could be used over any function that you create it is an amazing middleware
import asyncHandler from "./asyncHandler";
import jwt from "jsonwebtoken";
// i need to extract the user detail from the models
import User from "../models/User";

export const authenticate = asyncHandler(async (req, res, next)=>{
    // we are making this authenticate, this will be used when login or logout the user.
    let token = req.cookies.jwt;

    if(token){
        // if token exist check wether it is right or not
        try{
            const decode = await jwt.verify(token, process.env.JWT);
            // the middleware has the capability to add things to req in the actual controller
            req.user = await User.findOne(decode.userId).select("+password");
            next();
        }catch(error){
            res.status(401).json({message: error});
        }
    }else{
        res.status(401).json({message: "Unauthorized request"});
    }
});


//  check if the user isAdmin or not.

export const authorizeAdmin = asyncHandler(async (req, res, next)=>{
    if(req.user && req.user.isAdmin){
        next();
    }else{
        res.status(401).json({message: "Unauthorized request, Admins only"});
    }
});

