import Joi from "joi";

const objectId = Joi.string()
  .hex()
  .length(24)
  .message('"{{#label}}" must be a valid id');

const createProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150).required(),
  brand: Joi.string().trim().max(100).allow("", null), // Added optional brand field
  category: objectId.required(),
  price: Joi.number().min(0).default(0).allow(""),
  unit: Joi.string().trim().max(50),
  description: Joi.string().trim().allow("", null).max(1000),
  image: Joi.string().trim().allow("", null),
  status: Joi.string().valid("Active", "Inactive"),
});

const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150),
  brand: Joi.string().trim().max(100).allow("", null), // Added optional brand field
  category: objectId,
  price: Joi.number().min(0).default(0).allow(""),
  unit: Joi.string().trim().max(50),
  description: Joi.string().trim().allow("", null).max(1000),
  image: Joi.string().trim().allow("", null),
  status: Joi.string().valid("Active", "Inactive"),
}).min(1);

export const validateCreateProduct = (req, res, next) => {
  const { error } = createProductSchema.validate(req.body, {
    abortEarly: false,
  });
  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.details.map((d) => d.message),
    });
  }
  next();
};

export const validateUpdateProduct = (req, res, next) => {
  const { error } = updateProductSchema.validate(req.body, {
    abortEarly: false,
  });
  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.details.map((d) => d.message),
    });
  }
  next();
};
