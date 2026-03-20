import express from "express";
import User from "../models/User.js";
import Contest from "../models/Contest.js";

const router = express.Router();

/**
 * 👤 Get all users
 */
router.get("/users", async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

/**
 * ✏️ Update user preferences / email toggle
 */
router.put("/users/:id", async (req, res) => {
  const { preferences, emailNotifications } = req.body;

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { preferences, emailNotifications },
    { new: true }
  );

  res.json(user);
});

/**
 * 📅 View contests (read-only)
 */
router.get("/contests", async (req, res) => {
  const contests = await Contest.find().sort({ startTime: 1 });
  res.json(contests);
});

export default router;
