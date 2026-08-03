import pino from 'pino';
import { env } from '@/src/lib/env';

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'req.headers.x-api-key',
      'password',
      'token',
      'secret',
    ],
    censor: '[REDACTED]',
  },
});
