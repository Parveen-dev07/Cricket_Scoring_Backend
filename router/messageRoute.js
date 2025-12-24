import { Router } from "express";

import { verifyToken } from "../middlewares/AuthMiddlwware.js";   
import { createConversation, getChatList } from "../controller/MessageController.js";

const MsgRoute = Router();

MsgRoute.get("/get-chats",verifyToken,getChatList)
MsgRoute.post("/create-conversation", verifyToken, createConversation);


export default MsgRoute