import express from "express";
import { addProfile, getMyProfiles } from "../controllers/profileController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addProfile);
router.get("/", protect, getMyProfiles);

export default router;
