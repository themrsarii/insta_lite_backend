import userModel from "../models/user.model.js"
import { generateToken,verifyToken } from "../utils/auth.utils.js";
import mongoose from "mongoose";


export const register = async (req,res)=>{
    const {username,email,password}= req.body;

    const user = await userModel.findOne({
        $or:[
            {username:username.toLowerCase()},
            {email:email.toLowerCase()},
        ]
    })

    if(user){
        res.status(400).json({
            message: "Username or email already exists"
        })
    }

    const newUser = await userModel.create({
        username:username.toLowerCase(),
        email:email.toLowerCase(),
        password:password
    })

    const token = generateToken({id:newUser._id,username:newUser.username})

    res.cookie("token",token,{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600000
    })

    return res.status(201).json({
        message: "User Registered Successfully",
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
    })
}

export const login = async (req,res)=>{
    const {username,email,password} = req.body;
    const user = await userModel.findOne({
        $or:[
            {username: username.toLowerCase()},
            {email: email.toLowerCase()}
        ]
    })

    if(!user){
        return res.status(400).json({
            message: "Invalid Credentials"
        })
    }

    const isPasswordValid = await user.comparePassword(password)

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid Credentials"
        })
    }

    const token = generateToken({id:user._id,username:user.username})
    res.cookie("token",token,{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: 'strict',
        maxAge: 3600000
    })

    return res.status(200).json({
        message: "User Logged In Successfully",
        user:{
            id: user._id,
            username: user.username,
            email:user.email
        }
    })
}