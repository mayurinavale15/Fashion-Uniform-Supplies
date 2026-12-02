import express from "express";
const router = express.Router();

import {
  createCategory,
  getAllCategories,
  getPublicCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

import { validateCreateCategory, validateUpdateCategory } from "../validators/category.validator.js";
import { protect } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

// ---------- Public routes ----------
router.get("/public", getPublicCategories);

// ---------- Admin routes (protected) ----------
router.use(protect, isAdmin);

router.post("/", validateCreateCategory, createCategory);
router.get("/", getAllCategories);
router.get("/:id", getCategoryById);
router.put("/:id", validateUpdateCategory, updateCategory);
router.delete("/:id", deleteCategory);

export default router;