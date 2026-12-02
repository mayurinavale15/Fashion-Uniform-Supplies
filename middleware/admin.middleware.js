import ROLES from "../constants/roles.js";
import { error } from "../utils/response.js";

// Must run AFTER auth.middleware's protect (needs req.user)
export const isAdmin = (req, res, next) => {
  if (req.user?.role !== ROLES.ADMIN) {
    return error(res, 403, "Admin access required.");
  }

  next();
};
