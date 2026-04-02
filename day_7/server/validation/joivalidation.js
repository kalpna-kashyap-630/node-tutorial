import Joi from "joi";

// Schema for creating a user
export const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone_number: Joi.string()
    .pattern(/^[0-9]{10,15}$/)
    .required()
});

// Schema for updating a user (all fields optional)
export const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(50),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  phone_number: Joi.string().pattern(/^[0-9]{10,15}$/)
});
