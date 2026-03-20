import mongoose from "mongoose";

const externalContestSchema = new mongoose.Schema(
  {
    name: String,
    site: String,
    start_time: String,
    end_time: String,
    url: String
  },
  { timestamps: true }
);

export default mongoose.model("ExternalContest", externalContestSchema);
