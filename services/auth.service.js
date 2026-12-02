import crypto from "crypto";
import User from "../models/user.model.js";
import { generateToken } from "../utils/token.util.js";
import { sendResetPasswordEmail } from "../utils/email.util.js";

const loginAdmin = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    const err = new Error("Invalid email or password.");
    err.statusCode = 401;
    throw err;
  }

  if (!user.isActive) {
    const err = new Error("Account is deactivated.");
    err.statusCode = 403;
    throw err;
  }

  // Generate ONE JWT token valid for 7 days
  const token = generateToken(user._id, user.role);

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const logoutAdmin = async () => {
  // No refresh token anymore.
  // Logout is handled by clearing the cookie.
  return;
};

const getProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const err = new Error("User not found.");
    err.statusCode = 404;
    throw err;
  }

  return user;
};

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  // Never reveal whether the email exists
  if (!user) return;

  const rawToken = user.createPasswordResetToken();

  await user.save({
    validateBeforeSave: false,
  });

  const resetUrl = `${process.env.CLIENT_URL}/admin/reset-password/${rawToken}`;

  try {
    await sendResetPasswordEmail(user.email, resetUrl);
  } catch (err) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save({
      validateBeforeSave: false,
    });

    const error = new Error(
      "Could not send reset email. Try again later."
    );

    error.statusCode = 500;
    throw error;
  }
};

const resetPassword = async (rawToken, newPassword) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: {
      $gt: Date.now(),
    },
  });

  if (!user) {
    const err = new Error(
      "Reset link is invalid or has expired."
    );

    err.statusCode = 400;
    throw err;
  }

  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();
};

const changePassword = async (
  userId,
  currentPassword,
  newPassword
) => {
  const user = await User.findById(userId).select("+password");

  if (!user) {
    const err = new Error("User not found.");
    err.statusCode = 404;
    throw err;
  }

  const isMatch = await user.comparePassword(currentPassword);

  if (!isMatch) {
    const err = new Error(
      "Current password is incorrect."
    );

    err.statusCode = 401;
    throw err;
  }

  user.password = newPassword;

  await user.save();
};

export default {
  loginAdmin,
  logoutAdmin,
  getProfile,
  forgotPassword,
  resetPassword,
  changePassword,
};