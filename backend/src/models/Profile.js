// import mongoose from "mongoose";

// const profileSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   platform: {
//     type: String,
//     required: true
//   },
//   username: {
//     type: String,
//     required: true
//   },
//   profileUrl: String
// }, { timestamps: true });

// profileSchema.index({ userId: 1, platform: 1 }, { unique: true });

// export default mongoose.model("Profile", profileSchema);
import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  platform: {
    type: String,
    required: true
  },
  username: {
    type: String,
    required: true
  },
  profileUrl: String
}, { timestamps: true });

profileSchema.index({ userId: 1, platform: 1 }, { unique: true });

export default mongoose.model("Profile", profileSchema);
