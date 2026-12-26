
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { useMemo } from "react";

const userScheme = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is Required"],
    unique: true,
    lowercase: true,
    trim: true,
  },

  email: {
    type: String,
    required: [true, "Email is Required"],
    unique: true,
    trim: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: [true, "Password is Required"],
    trim: true,
  },
});

// Pre-save middleware
userScheme.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

userScheme.methods.comparePassword = async function (candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password)
}

const userModel = mongoose.model("users", userScheme);
export default userModel
