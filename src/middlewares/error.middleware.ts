import { NextFunction, Request, Response } from 'express';

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  if (process.env.NODE_ENV !== 'test') {
    // log đơn giản; có thể thay bằng winston/pino
    // eslint-disable-next-line no-console
    console.error(`[ERROR] ${status} - ${message}`, err?.stack ?? '');
  }
  res.status(status).json({ error: message });
}
