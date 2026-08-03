import { NextRequest } from 'next/server';
import { openapi } from '@/src/lib/openapi';
import { enforceRateLimit, errorResponse, jsonResponse } from '@/src/lib/http';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const { id, result } = enforceRateLimit(request);

  if (!result.allowed)
    return errorResponse(
      429,
      'RATE_LIMITED',
      'Too many requests were received in this window.',
      'Wait for the rate limit window to reset, then try again.',
      id,
      request,
    );

  return jsonResponse(openapi, 200, request, id, {
    'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    'X-RateLimit-Remaining': String(result.remaining),
  });
}
