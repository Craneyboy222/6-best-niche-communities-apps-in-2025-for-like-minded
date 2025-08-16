/* Form configuration */
export const FORM_CONFIG = {
  maxFieldLength: 255, // Maximum length for form fields
  minPasswordLength: 8, // Minimum password length for security
  enableValidation: true,
  validationMessages: {
    required: 'This field is required.',
    email: 'Invalid email format.',
    password: 'Password must be at least 8 characters long.'
  },
  enableLogging: true
};

export function validateFormConfig(config) {
  if (config.minPasswordLength < 8) throw new Error('Password length cannot be less than 8 characters.');
  return true;
}