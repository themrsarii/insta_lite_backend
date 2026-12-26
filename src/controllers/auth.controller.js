import { use } from "react";
import userModel from "../models/user.model.js"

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
}