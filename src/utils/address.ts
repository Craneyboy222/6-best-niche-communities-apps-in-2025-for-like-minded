/* Address utilities */

export const validateZipCode = (zipCode: string): boolean => {
  const usZipCodeRegex = /^\d{5}(-\d{4})?$/;
  return usZipCodeRegex.test(zipCode);
};

export const formatAddress = (address: { street: string; city: string; state: string; zip: string; }): string => {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
};