
import mongoose from "mongoose";





const Usermodel = new mongoose.Schema({
  first_name: {
    type: String,
    required: true,  
   
  },
  last_name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: null,
  },
  mobile:{
    type:String,
    unique:true
  },
  email:{
   type:String
  },
  otp: {
    type: String,
  },
  otpExpire:Date,
  isVerified: {
    type: Boolean,
    default: false,
  },
  password:String,
  role:{
    type:String,
    enum:["user","vendor","admin"],
    default:"user"

  },
  // player:PlayerSchema,
  deletedAt: {  
    type: Date,
    default: null,
  },
},{timestamps:true});

const User = new mongoose.model("User", Usermodel);

export default User;