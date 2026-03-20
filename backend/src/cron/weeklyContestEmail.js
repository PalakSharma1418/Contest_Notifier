import cron from "node-cron";
import moment from "moment-timezone";
import User from "../models/User.js";
import Contest from "../models/Contest.js";
import { sendEmail } from "../utils/emailService.js";

const TZ = "Asia/Kolkata";

// 🧠 Monday 9 AM IST
cron.schedule(
  "0 9 * * 1",
  //"*/2 * * * *",
  async () => {
    console.log("📬 Weekly contest mail cron started");

    try {
      const now = moment().tz(TZ).toDate();
      const weekEnd = moment().tz(TZ).add(7, "days").toDate();

      const users = await User.find({ emailNotifications: true });

      for (const user of users) {
        if (!user.preferences?.length) continue;

        const contests = await Contest.find({
          platform: { $in: user.preferences },
          startTime: { $gte: now, $lte: weekEnd },
        }).sort({ startTime: 1 });

        if (!contests.length) continue;

        let html = `<h2>📅 Upcoming Contests (This Week)</h2><ul>`;

        for (const c of contests) {
          html += `
            <li>
              <b>${c.name}</b><br/>
              ${c.platform}<br/>
              🕒 ${moment(c.startTime)
                .tz(TZ)
                .format("ddd, DD MMM • hh:mm A")}
            </li><br/>
          `;
        }

        html += "</ul>";

        await sendEmail(
          user.email,
          "🚀 Weekly Coding Contests (IST)",
          html
        );
      }

      console.log("✅ Weekly contest mails sent");
    } catch (err) {
      console.error("❌ Weekly mail cron error:", err.message);
    }
  },
  { timezone: TZ }
);

// import cron from "node-cron";
// import User from "../models/User.js";
// import Contest from "../models/Contest.js";
// import { sendEmail } from "../utils/emailService.js";

// cron.schedule("*/1 * * * *", async () => { //0 9 * * 1
//   console.log("✅ Weekly email cron running");
//   // Monday 9 AM
//   const users = await User.find({ emailNotifications: true });

//   for (let user of users) {
//     const contests = await Contest.find({
//       platform: { $in: user.preferences },
//       startTime: {
//         $gte: new Date(),
//         $lte: new Date(Date.now() + 7*24*60*60*1000)
//       }
//     });


//     if (contests.length === 0) continue;

//     let html = `<h2>This week's contests</h2><ul>`;
//     contests.forEach(c => {
//       html += `<li>${c.name} - ${c.platform}</li>`;
//     });
//     html += `</ul>`;

//     await sendEmail(user.email, "📅 This Week's Coding Contests", html);
//   }
// });

