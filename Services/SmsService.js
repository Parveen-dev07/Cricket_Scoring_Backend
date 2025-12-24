import crypto from "crypto";
import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export default async function sendOtpSms(mobile, otp){
  try {
    const message = await client.messages.create({
      body: `Your OTP is ${otp}. It will expire in ${process.env.OTP_EXPIRY_TIME}`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to:mobile
    });
    console.log(`otp send to${mobile} : ${message.sid}`);
    
return message.sid
  } catch (error) {
    console.log("show error otp:", error.message);
    throw new Error("failed to send OTP")
    
  }
}