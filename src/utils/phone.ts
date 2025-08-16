/* Phone utilities */

export const formatPhoneNumber = (phoneNumber: string): string => {
  const cleaned = ('' + phoneNumber).replace(/\D/g, '');
  const match = cleaned.match(/^\(?([2-9]{1}[0-9]{2})\)?([2-9]{1}[0-9]{2})([0-9]{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  return phoneNumber;
};

export const validatePhoneNumber = (phoneNumber: string): boolean => {
  const phoneRegex = /^(\+\d{1,2}\s?)?1?\-?\.?\s?\(?[2-9]{1}[0-9]{2}\)?[\s.-]?[2-9]{1}[0-9]{2}[\s.-]?[0-9]{4}$/;
  return phoneRegex.test(phoneNumber);
};