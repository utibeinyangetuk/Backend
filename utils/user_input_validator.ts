import Joi from 'joi';

export const registerUserSchema = Joi.object({
	name: Joi.string().trim().min(2).max(100).required(),

	email: Joi.string().trim().email().lowercase().required(),

	password: Joi.string().min(3).max(72).required(),

	delivery_address: Joi.string().trim().min(5).max(255).required(),

	role: Joi.string().valid('user', 'admin').default('user'),
});
