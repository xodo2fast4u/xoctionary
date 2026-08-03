import { NextRequest } from 'next/server';
import { findWord } from '@/src/lib/db';
import { errorResponse, enforceRateLimit, jsonResponse } from '@/src/lib/http';
import { wordSchema } from '@/src/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest, context: { params: Promise<{ word: string }> }) {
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
    const { word } = await context.params;
    const value = decodeURIComponent(word).trim();
    const parsed = wordSchema.parse(value);
    const entries = findWord(parsed);
    if (!entries.length)
      return errorResponse(
        404,
        'WORD_NOT_FOUND',
        `No dictionary entry was found for "${parsed}".`,
        'Check the spelling or use the search endpoint to find matching words.',
        id,
        request,
      );
    return jsonResponse({ data: entries, meta: { count: entries.length } }, 200, request, id, {
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'X-RateLimit-Remaining': String(result.remaining),
    });
  } catch {
    return errorResponse(
      400,
      'INVALID_WORD',
      'The requested word is not valid.',
      'Use letters, numbers, spaces and apostrophes within the documented word length.',
      id,
      request,
    );
  }
}
