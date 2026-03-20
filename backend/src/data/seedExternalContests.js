import mongoose from "mongoose";
import dotenv from "dotenv";
import ExternalContest from "../models/ExternalContest.js";

dotenv.config();

const seedData = [
  {
    name: "LeetCode Weekly Contest (Seed)",
    site: "LeetCode",
    start_time: "2026-02-01T02:30:00.000Z",
    end_time: "2026-02-01T04:00:00.000Z",
    url: "https://leetcode.com/contest"
  },
  {
    name: "Codeforces Round (Seed)",
    site: "CodeForces",
    start_time: "2026-02-02T17:35:00.000Z",
    end_time: "2026-02-02T19:35:00.000Z",
    url: "https://codeforces.com/contests"
  },
  {
    name: "CodeChef Starters (Seed)",
    site: "CodeChef",
    start_time: "2026-02-03T14:30:00.000Z",
    end_time: "2026-02-03T17:30:00.000Z",
    url: "https://www.codechef.com/contests"
  }
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await ExternalContest.deleteMany({});
  await ExternalContest.insertMany(seedData);

  console.log("✅ External contests seeded successfully");
  process.exit();
};

seed();
