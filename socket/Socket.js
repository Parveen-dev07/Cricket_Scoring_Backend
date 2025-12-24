import jwt from "jsonwebtoken"
import User from "../models/User.js";

export default function SocketConnection(io){
  io.use(async(next,socket)=>{
    try {
      const token = socket.handshake.auth?.token;
      if(!token) return next(new Error("No Token"));
       const decode = jwt.verify(token, process.env.JWT_TOKEN_SECRET_KET);   
       socket.userId = decode.id;
       socket.user = await User.findById(decode.id).select("-password");
       next()
    } catch (error) {
      next(new Error("Auth Error"))
    }
  })

  io.on("connection", (socket) => {
    console.log("user connected...", socket.userId);

    socket.on("joinRoom", (conversationId)=>{
      socket.join(conversationId);
      console.log(`user ${socket.userId} join room ${conversationId}`);
      
    });
    socket.on("leaveRoom",(conversationId)=>{
      socket.leave(conversationId);
      console.log(`User ${socket.userId} leave room ${conversationId}`);
      
    });
    socket.on("disconnect", ()=>{
      console.log("scoket disconnected", socket.userId);
      
    })
  });
}