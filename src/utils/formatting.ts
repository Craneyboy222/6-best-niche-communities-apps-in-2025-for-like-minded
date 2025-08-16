export const formatText = (text: string): string => {
  return text.trim().replace(/\s+/g, ' ');
};

export const formatTitle = (text: string): string => {
  const formatted = formatText(text);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};