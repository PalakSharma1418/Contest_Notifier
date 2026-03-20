import cron from "node-cron";
import axios from "axios";
import Contest from "../models/Contest.js";

const fetchContests = async () => {
  try {
    console.log("⏳ Fetching contests from CLIST...");

    const response = await axios.get(
      "https://clist.by/api/v2/contest/",
      {
        params: {
          username: process.env.CLIST_USERNAME,
          api_key: process.env.CLIST_API_KEY,
          limit: 50,
        },
      }
    );

    const contests = response.data.objects.map(c => ({
      name: c.event,
      platform: c.resource,
      startTime: new Date(c.start),
      endTime: new Date(c.end),
      url: c.href,
    }));

    await Contest.deleteMany({});
    await Contest.insertMany(contests);

    console.log("✅ Contests saved:", contests.length);
  } catch (err) {
    console.error("❌ CLIST fetch error:", err.message);
  }
};

// run every 6 hours
cron.schedule("0 */6 * * *", fetchContests);
