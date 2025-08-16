import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date | string, dateFormat: string): string => {
  if (typeof date === 'string') {
    date = parseISO(date);
  }
  return format(date, dateFormat);
};

export const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};