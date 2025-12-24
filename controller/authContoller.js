
import PlayerSchema from "../models/PlayerSchema.js";
import User from "../models/User.js";
import { sendotp, verifyOtp } from "../Services/OtpService.js";
import { registerSchema } from "../validators/userValidator.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


const genrateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_TOKEN_SECRET_KET, {
    expiresIn: "30d",
  });
};
export const registerUser = async(req,res)=>{
  try {
    const { error } = registerSchema.validate(req.body);
    if(error) return res.status(400).json({
      messsage:error.details[0].message   
    })
    const {
      first_name,
      last_name,
      mobile,
      role,
      password,
      Player_role,
      jersey_number,
    } = req.body;
    let user = await User.findOne({mobile});
    if(user){
     return  res.status(400).json({
        message:"User already exist with this number",
        success:false
      })
    }
    const salt = await bcrypt.genSalt(10)
    const haspassword = await bcrypt.hash(password, salt);
    let data = await User.create({
      first_name,
      last_name,
      mobile,
      role,
      password: haspassword,
    }); 
    await PlayerSchema.create({
      user:data._id,
      Player_role:Player_role,
      jersey_number:jersey_number
    }) 
    await sendotp(data);
    res.status(200).json({
      message:'otp send successfully',
      success:true,
      data:data
    })
  } catch (error) {
    res.status(500).json({error:error.message})    
  }
}

export const VerifyOtp = async(req,res)=>{
  try {
    const {mobile, otp} = req.body;
    if(!mobile || !otp){
      return res.status(400).json({
        message:"Please provide mobile or OTP",
        success:false
      })
    }
    const user = await User.findOne({mobile});
    if(!user){
      return res.status(400).json({
        message:"invalid mobile number",
        success:false
      })
    }
    const now = Date.now()
    if(now > user.otpExpire){
      return res.status(400).json({
        message:"Otp Expired",
        success:false
      })
    }
    if(user.otp !== otp){
      return res.status(400).json({
        message:"Please provide valid otp",
        success:false
      })
    }
    user.isVerified = true;
    user.otp = null
    user.otpExpire = null
    await user.save()
    res.status(200).json({
      message:"OTP verify successfully",
      success:true,
      date:user
    })
  } catch (error) {
    console.log(error)
  }
}

export const LoginUser = async(req,res)=>{
  try {
    const {mobile,password} = req.body; 
    console.log("rew.bpody---->",req.body);
    
    if (!mobile || !password) {
      return res.status(400).json({
        message: "Please provide required fields",
        success: false,
      });
    }
    const user = await User.findOne({mobile});
    if(!user){
      return res.status(400).json({
        message:"Please enter valid mobile number",
        success:false
      })
    }
    const HasPass = await bcrypt.compare(password, user.password);
    if(!HasPass){
      return res.status(400).json({
        success:false,
        message:"credentials not match"
      })
    }
    if(user.isVerified !== true){
      return res.status(400).json({
        message:"You are not verified user",
        success:false
      })
    }
    const token = genrateToken(user._id, user.role)

    res.status(200).json({
      message:"Login successfully",
      success:true,
      data:{
        id:user._id,
        first_name:user.first_name,
        last_name:user.last_name,
        mobile:user.mobile,
        role:user.role

      },
      token:token
    })
    // const 
  } catch (error) {
    console.log(error)
    return res.status(400).json({
      message:"Server error",
      success:false,
      error:error.message
    })
  }
}

export const GetUserListing = async(req,res)=>{
  try {
    const userId = req.user.id;
    const {page = 1, limit = 10, search} = req.body
    const currentpage = parseInt(page);
    const currenLimit = parseInt(limit);
    const skip = parseInt(page - 1) * currenLimit;
    const query = {
      _id:{$ne : userId},
      
    }
    if(search){
      query.name = {$regex:search, $options:"i"}
    }
   const [total,data] = await Promise.all([
    User.countDocuments(query),  
    User.find(query).skip(skip).limit(currenLimit)
   ])
   const totalPages = Math.ceil(total / currenLimit)
    return res.status(200).json({
      message:"Get user listing successfully",
      success:true,
      page:currentpage,
      totalpages:totalPages,
      data:data

    })


  } catch (error) {
    console.log("shoe errro from server-->",error);
    return res.status(500).json({
      message:"Internal server error",
      success:false
    })
    
  }
}

