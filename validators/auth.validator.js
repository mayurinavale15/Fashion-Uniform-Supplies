import { error } from "../utils/response.js";

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.push("Valid email address is required.");
  }
  if (!password || password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }

  if (errors.length) return error(res, 400, errors.join(" "));
  next();
};

const validateForgotPassword = (req, res, next) => {
  const { email } = req.body;
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return error(res, 400, "Valid email address is required.");
  }
  next();
};

const validateResetPassword = (req, res, next) => {
  const { password } = req.body;
  const errors = [];

  if (!password || password.length < 8) {
    errors.push("Password must be at least 8 characters.");
  }
  if (password && !/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter.");
  }
  if (password && !/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number.");
  }

  if (errors.length) return error(res, 400, errors.join(" "));
  next();
};

const validateChangePassword = (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  const errors = [];

  if (!currentPassword) errors.push("Current password is required.");
  if (!newPassword || newPassword.length < 8) {
    errors.push("New password must be at least 8 characters.");
  }
  if (newPassword && !/[A-Z]/.test(newPassword)) {
    errors.push("New password must contain at least one uppercase letter.");
  }
  if (newPassword && !/[0-9]/.test(newPassword)) {
    errors.push("New password must contain at least one number.");
  }

  if (errors.length) return error(res, 400, errors.join(" "));
  next();
};

export {
  validateLogin,
  validateForgotPassword,
  validateResetPassword,
  validateChangePassword,
};
