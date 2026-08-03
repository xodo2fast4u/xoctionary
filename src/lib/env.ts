import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  APP_URL: z.string().url().default('http://localhost:3000'),
  ALLOWED_ORIGINS: z.string().default('http://localhost:3000'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60000),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(100),
  DATABASE_PATH: z.string().min(1).default('./src/data/dictionary.db'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
});

export const env = schema.parse({
  NODE_ENV: process.env.NODE_ENV,
  APP_URL: process.env['APP_URL'],
  ALLOWED_ORIGINS: process.env['ALLOWED_ORIGINS'],
  RATE_LIMIT_WINDOW_MS: process.env['RATE_LIMIT_WINDOW_MS'],
  RATE_LIMIT_MAX: process.env['RATE_LIMIT_MAX'],
  DATABASE_PATH: process.env['DATABASE_PATH'],
  LOG_LEVEL: process.env['LOG_LEVEL'],
});

export const allowedOrigins = env.ALLOWED_ORIGINS.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
