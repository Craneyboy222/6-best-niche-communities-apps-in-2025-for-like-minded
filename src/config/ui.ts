/* UI configuration */
export const UI_CONFIG = {
  theme: 'light', // Options: 'light', 'dark'
  primaryColor: '#1E90FF',
  secondaryColor: '#FFFFFF',
  enableAnimations: true,
  dateFormat: 'MM/DD/YYYY',
  language: 'en', // Default language
  enableLogging: true
};

export function validateUIConfig(config) {
  if (typeof config.primaryColor !== 'string' || !/^#[0-9A-F]{6}$/i.test(config.primaryColor)) {
    throw new Error('Invalid primary color format.');
  }
  return true;
}