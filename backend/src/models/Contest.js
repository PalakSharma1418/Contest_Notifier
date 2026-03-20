import mongoose from "mongoose";

const contestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    platform: {
      type: String,
      required: true, // Codeforces, LeetCode, etc.
    },
    startTime: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number, // in minutes
      required: true,
    },
    link: {
      type: String,
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reminderSent: {
      type: Boolean,
      default: false
    },
  },
  { timestamps: true }
);

export default mongoose.model("Contest", contestSchema);
