import type { NextRequest } from 'next/server';
import { allowedOrigins } from '@/src/lib/env';
import { clientIp, requestId } from '@/src/lib/request';
import { rateLimit } from '@/src/lib/rate-limit';
import { logger } from '@/src/lib/logger';
import type { ApiError } from '@/types/api';

export function headersFor(request: NextRequest, responseHeaders: Headers, id: string) {
  const origin = request.headers.get('origin');

  if (origin && allowedOrigins.includes(origin)) {
    responseHeaders.set('Access-Control-Allow-Origin', origin);
    responseHeaders.set('Access-Control-Allow-Credentials', 'false');
    responseHeaders.set('Vary', 'Origin');
  }

  responseHeaders.set('X-Request-ID', id);
  responseHeaders.set('X-Content-Type-Options', 'nosniff');
  responseHeaders.set('X-Frame-Options', 'DENY');
  responseHeaders.set('Referrer-Policy', 'no-referrer');
  responseHeaders.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  responseHeaders.set(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  );

  return responseHeaders;
}

export function enforceRateLimit(request: NextRequest) {
  const id = requestId(request);
  const ip = clientIp(request);
  const result = rateLimit(`${ip}:${request.nextUrl.pathname}`);
  return { id, ip, result };
}

export function errorResponse(
  status: number,
  code: string,
  message: string,
  action: string,
  id: string,
  request: NextRequest,
) {
  const body: ApiError = { error: { code, message, action, requestId: id } };

  const headers = headersFor(
    request,
    new Headers({ 'Content-Type': 'application/json; charset=utf-8' }),
    id,
  );

  logger.error(
    { requestId: id, method: request.method, path: request.nextUrl.pathname, status, code },
    'API request failed',
  );

  return new Response(JSON.stringify(body), { status, headers });
}

export function jsonResponse(
  data: unknown,
  status: number,
  request: NextRequest,
  id: string,
  extra?: Record<string, string>,
) {
  const headers = headersFor(
    request,
    new Headers({ 'Content-Type': 'application/json; charset=utf-8', ...extra }),
    id,
  );

  return new Response(JSON.stringify(data), { status, headers });
}
