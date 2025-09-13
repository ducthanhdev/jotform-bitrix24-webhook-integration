import { Request, Response } from 'express';

export const getHealth = (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'node-ts-starter', time: new Date().toISOString() });
};
