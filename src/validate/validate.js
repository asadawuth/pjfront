import Joi from "joi";

export const loginSchema = Joi.object({
  emailOrMobile: Joi.string().required().messages({
    "string.empty": "loginForm.emailOrMobile.empty",
    "any.required": "loginForm.emailOrMobile.required",
  }),
  password: Joi.string().required().messages({
    "string.empty": "loginForm.password.empty",
    "any.required": "loginForm.password.required",
  }),
});
