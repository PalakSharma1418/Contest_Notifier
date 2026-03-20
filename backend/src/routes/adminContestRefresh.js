import express from "express";
import axios from "axios";
import ExternalContest from "../models/ExternalContest.js";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
  "/refresh",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const { data } = await axios.get(
        "https://kontests.net/api/v1/all",
        { timeout: 10000 }
      );

      await ExternalContest.deleteMany({});
      await ExternalContest.insertMany(data);

      res.json({ message: "Contests refreshed successfully" });
    } catch {
      res.status(500).json({ message: "Refresh failed due to network" });
    }
  }
);

export default router;
