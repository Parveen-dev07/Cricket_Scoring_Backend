import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./router/userRoute.js"
import cors from "cors"
import http from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken"

 

import SocketConnection from "./socket/Socket.js";
import MsgRoute from "./router/messageRoute.js";

dotenv.config();

// Fix __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;  
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://yourdomain.com",
];



// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/cricket_score_app")
  .then(() => console.log("DB connected successfully"))
  .catch((err) => console.log("DB connection failed:", err));

// Middleware


app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use("/public", express.static(path.join(__dirname, "public")));


// app.use((req, res, next) => {
//   console.log(req.method, req.url); // logs every request
//   next();
// });

app.use("/auth", authRoutes);
app.use("/msg",MsgRoute)
const httpServer = http.createServer(app);
const io = new Server(httpServer,{
  cors:{origin:"*"}
})

SocketConnection(io)
app.use((req,res,next)=>{
  req.io = io;
  next();
})
app.get("/", (req, res) => {
  res.send("Server is ready for workssss");  
});


// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });
httpServer.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
