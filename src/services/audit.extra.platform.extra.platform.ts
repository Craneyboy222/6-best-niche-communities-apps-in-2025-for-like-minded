import { Request, Response, NextFunction } from 'express';

export const auditLogger = (req: Request, res: Response, next: NextFunction) => {
  const { method, url, user } = req;
  console.log(`[${new Date().toISOString()}] ${method} ${url} - User: ${user?.userId}`);
  next();
};