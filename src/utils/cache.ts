import NodeCache from 'node-cache';
import { logError } from './logger';

const cache = new NodeCache({ stdTTL: 3600, checkperiod: 120 });

export const setCache = (key: string, value: any) => {
  try {
    cache.set(key, value);
  } catch (error) {
    logError('Cache Set Error', error);
  }
};

export const getCache = (key: string): any => {
  try {
    return cache.get(key);
  } catch (error) {
    logError('Cache Get Error', error);
    return null;
  }
};

export const deleteCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    logError('Cache Delete Error', error);
  }
};