import ContactRequest from "../models/contactRequest.model.js";
import { sendContactRequestEmail } from "../utils/email.util.js";

export const createContactRequest = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const contactRequest = await ContactRequest.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    try {
      await sendContactRequestEmail({
        name,
        email,
        phone,
        subject,
        message,
      });
    } catch (emailError) {
      console.error("Contact request email failed:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Your request has been submitted successfully.",
      data: contactRequest,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get all contact requests
 */
export const getContactRequests = async (req, res) => {
  try {
    const requests = await ContactRequest.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: requests,
    });
  } catch (error) {
    console.error("Get Contact Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch contact requests.",
    });
  }
};

/**
 * Get single contact request
 */
export const getContactRequestById = async (req, res) => {
  try {
    const request = await ContactRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Contact request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: request,
    });
  } catch (error) {
    console.error("Get Contact Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch contact request.",
    });
  }
};

/**
 * Update contact request status
 */
export const updateContactRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["new", "read", "replied", "closed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status.",
      });
    }

    const request = await ContactRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Contact request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Status updated successfully.",
      data: request,
    });
  } catch (error) {
    console.error("Update Contact Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update status.",
    });
  }
};

/**
 * Delete contact request
 */
export const deleteContactRequest = async (req, res) => {
  try {
    const request = await ContactRequest.findByIdAndDelete(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Contact request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Contact request deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Contact Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete contact request.",
    });
  }
};
