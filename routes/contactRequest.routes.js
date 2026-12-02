import express from "express";

import {
  createContactRequest,
  getContactRequests,
  getContactRequestById,
  updateContactRequestStatus,
  deleteContactRequest,
} from "../controllers/contactRequest.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

/**
 * PUBLIC
 * Website contact form submission
 */
router.post("/", createContactRequest);

/**
 * ADMIN
 * Contact request management
 */
router.get(
  "/",
  protect,
  isAdmin,
  getContactRequests
);

router.get(
  "/:id",
  protect,
  isAdmin,
  getContactRequestById
);

router.patch(
  "/:id/status",
  protect,
  isAdmin,
  updateContactRequestStatus
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteContactRequest
);

export default router;