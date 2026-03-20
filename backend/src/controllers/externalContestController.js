import ExternalContest from "../models/ExternalContest.js";
import { PLATFORMS } from "../config/platforms.js";

export const getExternalContests = async (req, res) => {
  const { platform } = req.query;

  let contests = await ExternalContest.find();

  if (platform) {
    const config = PLATFORMS.find(
      p => p.name.toLowerCase() === platform.toLowerCase()
    );

    if (!config) {
      return res.status(400).json({ message: "Invalid platform" });
    }

    contests = contests.filter(c =>
      c.site.toLowerCase().includes(config.siteKey)
    );
  }

  res.json({
    source: "clist-db-cache",
    count: contests.length,
    contests
  });
};
