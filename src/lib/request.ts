import { randomUUID } from 'node:crypto';
import type { NextRequest } from 'next/server';

export function requestId(request: NextRequest) {
  return request.headers.get('x-request-id')?.slice(0, 100) || randomUUID();
}

export function clientIp(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || request.headers.get('x-real-ip') || 'unknown';
}
