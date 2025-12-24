import mongoose from "mongoose";
import Team from "../models/TeanModel";
import { TeamSchemaValid } from "../validators/userValidator";
import User from "../models/User";

export const CreateTeam = async(req,res)=>{

  const { error } = TeamSchemaValid.validate(req.body);
  if(error){
    return res.status(400).json({
      message:error.details[0].message,
      success:false
    })
  }
  try {
   const { team_name, team_Logo, players, createdBy } = req.body;
   const playerIds = players.map((u)=> u._id)

   const playerExist = await User.find()
  } catch (error) {
    console.error(error)
    console.log("show server error ||", error.message);
    
    return res.status(400).json({
      message:"Internal server error",
      success:false
    })
  }
}