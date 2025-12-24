import crypto from "crypto";
import sendOtpSms from "./SmsService.js";;
import dotenv from "dotenv";


dotenv.config();
// import { error } from "console";

const OTP_EXPIRY_TIME = parseInt(process.env.OTP_EXPIRY_TIME) || 5;

export const generateOtp = () => {
  return crypto.randomInt(100000, 1000000).toString(); 
};

export const sendotp = async(user)=>{
  const otp = generateOtp();
  const expiry = new Date(Date.now() + OTP_EXPIRY_TIME * 60 * 1000);
  user.otp = otp;
  console.log("show otp for verify--->",user.otp);  
  
  user.otpExpire = expiry;
  await user.save() ;
  // await sendOtpSms(user.mobile,otp)   
  return otp
}

export const verifyOtp = async(user, otp)=>{
  const now = new Date()
  if(!user.otp || !user.otpExpire) throw new Error("OTP not generated");
  if(now > user.otpExpire) throw new Error("Otp Expired");
  if(user.otp !== otp) throw new Error("invalid OTP");
  user.isVerified  = true;
  user.otp = null;
  user.otpExpire = null;
  await user.save()
  return true
}

