import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { error } from "../utils/response.js";

const protect = async (req, res, next) => {
  const token = req.cookies?.accessToken;

  if (!token) {
    return error(res, 401, "Not authorized, no token provided.");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.type !== "access") {
      return error(res, 401, "Invalid token type.");
    }

    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return error(res, 401, "User no longer exists.");
    }
    if (!req.user.isActive) {
      return error(res, 403, "Account deactivated.");
    }

    next();
  } catch (err) {
    return error(res, 401, "Session expired or invalid. Please refresh or log in again.");
  }
};

export { protect };
