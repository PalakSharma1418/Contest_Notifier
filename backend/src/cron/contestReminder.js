import cron from "node-cron";
import moment from "moment-timezone";
import User from "../models/User.js";
import Contest from "../models/Contest.js";
import { sendEmail } from "../utils/emailService.js";

const TZ = "Asia/Kolkata";

// every 5 minutes
cron.schedule("*/5 * * * *", async () => {
  console.log("⏰ Reminder cron running");

  const now = moment().tz(TZ).toDate();
  const twoHoursLater = moment().tz(TZ).add(2, "hours").toDate();

  const contests = await Contest.find({
    reminderSent: { $ne: true },
    startTime: { $gte: now, $lte: twoHoursLater },
  });

  for (const contest of contests) {
    const users = await User.find({
      preferences: { $in: [contest.platform] },
      emailNotifications: true,
    });

    for (const user of users) {
      await sendEmail(
        user.email,
        "⏰ Contest Reminder",
        `
        <h3>${contest.name}</h3>
        <p>
          Platform: ${contest.platform}<br/>
          Starts at: ${moment(contest.startTime)
            .tz(TZ)
            .format("DD MMM, hh:mm A")}
        </p>
        `
      );
    }

    contest.reminderSent = true;
    await contest.save();
  }
});
