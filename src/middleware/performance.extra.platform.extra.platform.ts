import { Request, Response, NextFunction } from 'express';
import { cacheData, getCachedData } from '../services/cache';

export const cacheMiddleware = (duration: number) => async (req: Request, res: Response, next: NextFunction) => {
  const key = req.originalUrl;
  const cachedData = await getCachedData(key);
  if (cachedData) {
    return res.json(cachedData);
  }
  res.sendResponse = res.json;
  res.json = (body: any) => {
    cacheData(key, body, duration);
    res.sendResponse(body);
  };
  next();
};

export const performanceLogger = (req: Request, res: Response, next: NextFunction) => {
  const startHrTime = process.hrtime();
  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`${req.method} ${req.url} [${res.statusCode}] ${elapsedTimeInMs}ms`);
  });
  next();
};