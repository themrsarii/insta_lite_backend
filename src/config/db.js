import config from "./config.js"
import mongoose from "mongoose"

const connectDB = async ()=>{

await mongoose.connect(config.MONGO_URI)

console.log("Connected to MONGODB")

}

export default connectDB