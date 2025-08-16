import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

export const loggingMiddleware = morgan(':method :url :status :res[content-length] - :response-time ms', {
  stream: {
    write: (message: string) => console.log(`[HTTP] ${message.trim()}`)
  }
});