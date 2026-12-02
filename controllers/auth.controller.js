import jwt from "jsonwebtoken";
import authService from "../services/auth.service.js";
import { success } from "../utils/response.js";
import { setAuthCookie, clearAuthCookie } from "../utils/token.util.js";
import asyncHandler from "../utils/asyncHandler.js";

const login = asyncHandler(async (req, res) => {
  const { token, user } = await authService.loginAdmin(req.body);

  setAuthCookie(res, token);

  return success(res, 200, "Login successful.", { user });
});

const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);

  return success(res, 200, "Logged out successfully.");
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user._id);
  return success(res, 200, "Profile fetched successfully.", user);
});

const forgotPassword = asyncHandler(async (req, res) => {
  await authService.forgotPassword(req.body.email);
  return success(res, 200, "If that email exists, a reset link has been sent.");
});

const resetPassword = asyncHandler(async (req, res) => {
  await authService.resetPassword(req.params.token, req.body.password);
  return success(res, 200, "Password reset successful. Please log in.");
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  await authService.changePassword(req.user._id, currentPassword, newPassword);
  clearAuthCookies(res); // force re-login since session was invalidated
  return success(
    res,
    200,
    "Password changed successfully. Please log in again.",
  );
});

export {
  login,
  logout,
  getProfile,
  forgotPassword,
  resetPassword,
  changePassword,
};
