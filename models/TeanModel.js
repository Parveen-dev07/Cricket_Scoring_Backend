import { ref, required } from "joi";
import mongoose from "mongoose";



const TeamSchema = new mongoose.Schema({
  players:[{
    type:mongoose.Types.ObjectId,
    ref:"User"
  }],
  team_name: {
    type: String,
    required: true,
  },
  team_Logo: {
    type: String,
    default: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  
  createdBy:{
    type:mongoose.Schema.ObjectId,
    ref:"User",
    required:true

  }
},
{timestamps:true});

const Team = mongoose.model("Team",TeamSchema);
export default Team
