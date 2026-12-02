import express from "express";
const router = express.Router();

import {
  createProduct,
  getAllProducts,
  getPublicProducts,
  getPublicProductById,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

import { validateCreateProduct, validateUpdateProduct } from "../validators/product.validator.js";
import { protect } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

// ---------- Public routes ----------
router.get("/public", getPublicProducts);
router.get("/public/:id", getPublicProductById);

// ---------- Admin routes (protected) ----------
router.use(protect, isAdmin);

router.post("/", validateCreateProduct, createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id", validateUpdateProduct, updateProduct);
router.delete("/:id", deleteProduct);

export default router;