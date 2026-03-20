// routes/externalContestRoutes.js

import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getExternalContests } from "../controllers/externalContestController.js";

const router = express.Router();

/**
 * GET /api/external-contests
 * GET /api/external-contests?platform=LeetCode
 */
router.get("/", protect, getExternalContests);

export default router;
// ApiKey palaksharma1418:af3f3853691aec011493a71b2ae1fb9ca015d8ef
// Authorization: ApiKey palaksharma1418:af3f3853691aec011493a71b2ae1fb9ca015d8ef