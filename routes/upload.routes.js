import express from "express";
const router = express.Router();
import { upload, forProducts, forCategories } from "../middleware/upload.middleware.js";
import { protect } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

router.use(protect, isAdmin);

router.post("/products", forProducts, upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded" });
  }
  const fileUrl = `/uploads/products/${req.file.filename}`;
  return res.status(201).json({ success: true, message: "Image uploaded", data: { url: fileUrl } });
});

router.post("/categories", forCategories, upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded" });
  }
  const fileUrl = `/uploads/categories/${req.file.filename}`;
  return res.status(201).json({ success: true, message: "Image uploaded", data: { url: fileUrl } });
});

export default router;