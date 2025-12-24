import mongoose from "mongoose";

const PlayerData = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  Player_role: {
    type: String,
    required: true,
    enum: ["batsman", "bowler", "allRounder", "wicketKeeper", "captain"],
  },
  jersey_number: { type: String },
  // isCaptain: {
  //   type: Boolean,
  //   default: false,
  // },
  // isViceCaptain: { type: Boolean, default: false },
});
const PlayerSchema = mongoose.model("PlayerSchema",PlayerData)
export default  PlayerSchema