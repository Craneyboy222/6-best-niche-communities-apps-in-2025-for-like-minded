import Joi from 'joi';

const userSchema = Joi.object({
  username: Joi.string().required(),
  email: Joi.string().email().required(),
  passwordHash: Joi.string().required(),
  profileInfo: Joi.object().optional()
});

export const validateData = (data: any, type: string) => {
  let schema;
  switch (type) {
    case 'User':
      schema = userSchema;
      break;
    // Add more schemas for other types
    default:
      throw new Error('Unknown validation type');
  }
  const { error } = schema.validate(data);
  if (error) {
    throw new Error(`Validation failed: ${error.message}`);
  }
};