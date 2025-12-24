
import mongoose from "mongoose";

const conversation = new mongoose.Schema({
  isGroup:{
    type:Boolean,
    default:false
  },
  name:{
  type:String,
  default:""

  },
  avtar:{
    type:String,
    default:""
  },
  members:[{
    type:mongoose.Schema.Types.ObjectId,  
    ref:"User",
    required:true
  }],
  admins:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  }],
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  lastMessageAt:{
    type:Date,
    default:Date.now
  },
  metaData:{
  type:Object, default:{} 
  }
},{timestamps:true})

conversation.index({members:1, lastMessageAt:-1})
const Conversation = new mongoose.model("Conversation", conversation)

export default Conversation;  