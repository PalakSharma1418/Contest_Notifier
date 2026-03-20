import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import Contest from "../models/Contest.js";

const router = express.Router();

/**
 * @route   POST /api/contests
 * @desc    Create contest (Admin only)
 */
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const contest = await Contest.create({
        ...req.body,
        createdBy: req.user._id,
      });

      res.status(201).json(contest);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
);

/**
 * @route   GET /api/contests
 * @desc    Get contests with filters + pagination
 * @query   platform=codeforces,codechef
 * @query   date=today | upcoming
 * @query   page=1
 * @query   limit=10
 */
router.get("/", protect, async (req, res) => {
  try {
    const { platform, date, page = 1, limit = 10 } = req.query;

    let filter = {};

    // Platform filter (single or multiple)
    if (platform) {
      const platforms = platform
        .split(",")
        .map((p) => p.trim().toLowerCase());

      filter.platform = { $in: platforms };
    }

    // Date filter
    const now = new Date();

    if (date === "today") {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);

      filter.startTime = {
        $gte: startOfDay,
        $lte: endOfDay,
      };
    }

    if (date === "upcoming") {
      filter.startTime = { $gt: now };
    }

    // Pagination
    const pageNumber = parseInt(page);
    const pageLimit = parseInt(limit);
    const skip = (pageNumber - 1) * pageLimit;

    const total = await Contest.countDocuments(filter);

    const contests = await Contest.find(filter)
      .sort({ startTime: 1 })
      .skip(skip)
      .limit(pageLimit);

    res.status(200).json({
      total,
      page: pageNumber,
      pages: Math.ceil(total / pageLimit),
      count: contests.length,
      contests,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
