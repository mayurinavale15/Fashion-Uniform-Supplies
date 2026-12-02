import express from "express";
const router = express.Router();

import { getDashboardStats } from "../controllers/dashboard.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

router.use(protect, isAdmin);
router.get("/stats", getDashboardStats);

export default router;