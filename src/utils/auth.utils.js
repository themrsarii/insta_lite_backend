import jwt from "jsonwebtoken"
import config from "../config/config.js"
import { token } from "morgan"

export const generateToken = async({id,username})=>{
    return jwt.sign({
        id,username
    },config.JWT_SECRET,{expiresIn:"1h"})
}

export const verifyToken = async (token)=>{
    return jwt.verify(token,config.JWT_SECRET)
}