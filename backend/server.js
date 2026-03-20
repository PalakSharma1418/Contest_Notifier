import dotenv from "dotenv";

// 🔒 load env FIRST
dotenv.config();

import connectDB from "./src/config/db.js";
import app from "./src/app.js";

// 🔥 cron jobs (side-effect imports)
import "./src/cron/fetchExternalContests.js";
import "./src/cron/weeklyContestEmail.js";
import "./src/cron/contestReminder.js";

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
