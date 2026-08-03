import { createHash } from 'node:crypto';
import { env } from '@/src/lib/env';

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function keyFor(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

export function rateLimit(identifier: string) {
  const now = Date.now();
  const key = keyFor(identifier);
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    const bucket = { count: 1, resetAt: now + env.RATE_LIMIT_WINDOW_MS };
    buckets.set(key, bucket);
    return { allowed: true, remaining: env.RATE_LIMIT_MAX - 1, resetAt: bucket.resetAt };
  }

  current.count += 1;
  const allowed = current.count <= env.RATE_LIMIT_MAX;
  return {
    allowed,
    remaining: Math.max(0, env.RATE_LIMIT_MAX - current.count),
    resetAt: current.resetAt,
  };
}
