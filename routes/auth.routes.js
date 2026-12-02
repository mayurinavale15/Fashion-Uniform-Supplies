import express from "express";
import {
  login,
  getProfile,
  logout,
  forgotPassword,
  resetPassword,
  changePassword,
} from "../controllers/auth.controller.js";
import {
  validateLogin,
  validateForgotPassword,
  validateResetPassword,
  validateChangePassword,
} from "../validators/auth.validator.js";
import { protect } from "../middleware/auth.middleware.js";
import {
  loginLimiter,
  forgotPasswordLimiter,
} from "../middleware/rateLimiter.middleware.js";

const router = express.Router();

router.post("/login", loginLimiter, validateLogin, login);
router.get("/profile", protect, getProfile);
router.post("/logout", protect, logout);

router.post("/forgot-password", forgotPasswordLimiter, validateForgotPassword, forgotPassword);
router.post("/reset-password/:token", validateResetPassword, resetPassword);

router.post("/change-password", protect, validateChangePassword, changePassword);

export default router;