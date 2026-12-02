import Joi from "joi";

const createCategorySchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  description: Joi.string().trim().allow("", null).max(500),
  image: Joi.string().trim().allow("", null),
  status: Joi.string().valid("Active", "Inactive"),
});

const updateCategorySchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  description: Joi.string().trim().allow("", null).max(500),
  image: Joi.string().trim().allow("", null),
  status: Joi.string().valid("Active", "Inactive"),
}).min(1);

export const validateCreateCategory = (req, res, next) => {
  const { error } = createCategorySchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.details.map((d) => d.message),
    });
  }
  next();
};

export const validateUpdateCategory = (req, res, next) => {
  const { error } = updateCategorySchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.details.map((d) => d.message),
    });
  }
  next();
};