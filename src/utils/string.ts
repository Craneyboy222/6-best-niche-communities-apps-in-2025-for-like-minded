export const sanitizeInput = (input: string): string => {
  return input.replace(/<[^>]*>?/gm, '');
};

export const truncateString = (str: string, length: number): string => {
  return str.length > length ? str.slice(0, length) + '...' : str;
};