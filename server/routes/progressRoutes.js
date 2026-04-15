import express from "express";
import { toggleSolved, toggleBookmark, getProgress } from '../controllers/progressController.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// All progress routes require authentication
router.use(requireAuth);

router.get("/", getProgress);
router.post("/toggle-solved", toggleSolved);
router.post("/toggle-bookmark", toggleBookmark);

export default router;
