import dotenv from 'dotenv';
dotenv.config();

const parseOrigins = (raw?: string): string[] => {
  if (!raw) return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

const nodeEnv = process.env.NODE_ENV || 'development';
const jwtSecret = process.env.JWT_SECRET || '';

if (nodeEnv === 'production' && jwtSecret.length < 16) {
  throw new Error(
    'FATAL SECURITY ERROR: JWT_SECRET must be set to at least 16 characters in production.'
  );
}

export const config = {
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 5000,
  nodeEnv,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  allowedOrigins: parseOrigins(process.env.CLIENT_URL),
  allowVercelPreviews: process.env.ALLOW_VERCEL_PREVIEWS === 'true',
  jwtSecret: jwtSecret || 'dev-only-jwt-secret-rj-2026',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  databaseUrl: process.env.DATABASE_URL || '',
};
