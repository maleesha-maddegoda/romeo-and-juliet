import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === 'production';
  const safeMessage =
    isProd && statusCode >= 500 ? 'Internal Server Error' : err.message || 'Internal Server Error';

  console.error(`[Error] ${req.method} ${req.url} (${statusCode}) - ${err.message}`);

  res.status(statusCode).json({
    success: false,
    message: safeMessage,
    ...(!isProd && { stack: err.stack }),
  });
};
