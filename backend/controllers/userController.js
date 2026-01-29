// first controller would be for creating the user.
import User from "../models/User.js";
import bcrypt from "bcrypt";
import { createToken } from "../utils/createToken.js";
import asyncHandler from "../middlewares/asyncHandler.js";

export const createUser = asyncHandler(async (req, res) => {
    // how do i create a user, i will be provided with some data, what that data is will be checked by looking at the schema of the user.
    const {username, email , password} = req.body;
    // check wether all input fields are provided.
    if(!username || !email || !password){
        return res.status(400).json({message : "Please fill all input fields"});
    }
    // now check wether already a user exist.
    const userExist = await User.findOne({email});

    if(userExist) return res.status(409).json({message: "User already exists."});

    // now hash the password before storing it into the db.
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({username, email, password: hashedPassword});

    try{
        await newUser.save();
        createToken(res, newUser._id);

        return res.status(201).json({
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            isAdmin: newUser.isAdmin, // by default it is false, how to make it true we will see very soon
        })
    }catch(err){
        return res.status(400).json({
            messgae: `${err}`
        })
    }
})
