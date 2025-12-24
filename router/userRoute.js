import { Router } from "express";
import { GetUserListing, LoginUser, registerUser, VerifyOtp } from "../controller/authContoller.js";
import { verifyToken } from "../middlewares/AuthMiddlwware.js";
const userRoute = Router()


// userRoute.get("/",(req,res)=>{res.send("user rputer jfkdkf")})
userRoute.post("/register-user",registerUser);
userRoute.post("/verify-otp", VerifyOtp);
userRoute.post("/auth-login", LoginUser);
userRoute.post("/user-listing", verifyToken, GetUserListing);

export default userRoute;