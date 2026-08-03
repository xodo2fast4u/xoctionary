import { NextRequest } from 'next/server';
import { randomWord } from '@/src/lib/db';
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
    const entry = randomWord();
    if (!entry)
      return errorResponse(
        503,
        'DICTIONARY_EMPTY',
        'The dictionary has no entries available.',
        'Restore the dictionary database and try again.',
        id,
        request,
      );
    return jsonResponse({ data: entry }, 200, request, id, {
      'Cache-Control': 'no-store',
      'X-RateLimit-Remaining': String(result.remaining),
    });
  } catch {
    return errorResponse(
      500,
      'DICTIONARY_UNAVAILABLE',
      'The dictionary could not complete this request.',
      'Try again shortly and include the request ID if the problem continues.',
      id,
      request,
    );
  }
}
