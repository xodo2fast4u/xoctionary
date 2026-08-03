import { NextRequest } from 'next/server';
import { stats } from '@/src/lib/db';
import { errorResponse, enforceRateLimit, jsonResponse } from '@/src/lib/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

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
  try {
    return jsonResponse({ data: stats() }, 200, request, id, {
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'X-RateLimit-Remaining': String(result.remaining),
    });
  } catch {
    return errorResponse(
      500,
      'STATISTICS_UNAVAILABLE',
      'Dictionary statistics are temporarily unavailable.',
      'Try again shortly.',
      id,
      request,
    );
  }
}
