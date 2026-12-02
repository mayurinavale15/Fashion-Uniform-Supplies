import express from "express";
const router = express.Router();

import {
  createBrand,
  getAllBrands,
  getPublicBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
} from "../controllers/brand.controller.js";

import { validateCreateBrand, validateUpdateBrand } from "../validators/brand.validator.js";
import { protect } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

// ---------- Public routes ----------
router.get("/public", getPublicBrands);

// ---------- Admin routes (protected) ----------
router.use(protect, isAdmin);

router.post("/", validateCreateBrand, createBrand);
router.get("/", getAllBrands);
router.get("/:id", getBrandById);
router.put("/:id", validateUpdateBrand, updateBrand);
router.delete("/:id", deleteBrand);

export default router;