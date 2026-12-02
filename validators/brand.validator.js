import Joi from "joi";

const createBrandSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  status: Joi.string().valid("Active", "Inactive"),
});

const updateBrandSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  status: Joi.string().valid("Active", "Inactive"),
}).min(1);

export const validateCreateBrand = (req, res, next) => {
  const { error } = createBrandSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.details.map((d) => d.message),
    });
  }
  next();
};

export const validateUpdateBrand = (req, res, next) => {
  const { error } = updateBrandSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.details.map((d) => d.message),
    });
  }
  next();
};