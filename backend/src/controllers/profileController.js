import Profile from "../models/Profile.js";
import { PLATFORMS } from "../config/platforms.js";

export const addProfile = async (req, res) => {
  const { platform, username } = req.body;

  const config = PLATFORMS.find(p => p.name === platform);
  if (!config) {
    return res.status(400).json({ message: "Invalid platform" });
  }

  const profile = await Profile.create({
    userId: req.user._id,
    platform,
    username,
    profileUrl: config.profileBase + username
  });

  res.json(profile);
};

export const getMyProfiles = async (req, res) => {
  const profiles = await Profile.find({ userId: req.user._id });
  res.json(profiles);
};
