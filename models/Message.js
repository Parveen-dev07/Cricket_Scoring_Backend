
import mongoose from "mongoose";

const message = new mongoose.Schema({
  conversation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Conversation",
    required: true,
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  text: {
    type: String,
    default: "",
  },
  type: {
    type: String,
    enum: ["text", "image", "file", "system"],
    default: "text",
  },
  fileUrl: { type: String, default: "" }, 
  fileName: { type: String },
  fileSize: { type: Number },
  fileMime: { type: String },
  edited:{type:Boolean,default:false},
  readBy:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}]  
},{timestamps:true});
message.index({ conversation: 1, createdAt: -1 });
const Message = new mongoose.model("Messages",message)

export default Message