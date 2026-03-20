import express from "express";
import protect from "../middleware/authMiddleware.js";
import { updatePreferences } from "../controllers/userController.js";

const router = express.Router();

// Test protected route
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

// 🔔 UPDATE PREFERENCES ROUTE (NEW)
router.put("/preferences", protect, updatePreferences);

export default router;
