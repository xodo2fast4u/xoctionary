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
    const data = stats();
    return jsonResponse(
      { data: { status: 'ok', dictionary: data.entries > 0 ? 'ready' : 'empty' } },
      200,
      request,
      id,
      { 'Cache-Control': 'no-store', 'X-RateLimit-Remaining': String(result.remaining) },
    );
  } catch {
    return errorResponse(
      503,
      'SERVICE_UNAVAILABLE',
      'The dictionary service is not ready.',
      'Try again shortly.',
      id,
      request,
    );
  }
}
