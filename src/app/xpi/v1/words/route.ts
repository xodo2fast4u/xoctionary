import { NextRequest } from 'next/server';
import { z } from 'zod';
import { searchWords } from '@/src/lib/db';
import { errorResponse, enforceRateLimit, jsonResponse } from '@/src/lib/http';
import { searchSchema } from '@/src/lib/validation';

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
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const input = searchSchema.parse(params);
    const data = searchWords(input);
    return jsonResponse(
      {
        data: data.rows,
        meta: {
          page: input.page,
          limit: input.limit,
          total: data.total,
          pages: Math.ceil(data.total / input.limit),
        },
      },
      200,
      request,
      id,
      {
        'Cache-Control': 'public, max-age=30, s-maxage=60',
        'X-RateLimit-Remaining': String(result.remaining),
      },
    );
  } catch (error) {
    if (error instanceof z.ZodError)
      return errorResponse(
        400,
        'INVALID_QUERY',
        'The query parameters are not valid.',
        'Check the parameter names, values and limits described in the API documentation.',
        id,
        request,
      );
    return errorResponse(
      500,
      'DICTIONARY_UNAVAILABLE',
      'The dictionary could not complete this request.',
      'Try the request again shortly. If the problem continues, include the request ID when reporting it.',
      id,
      request,
    );
  }
}

export async function OPTIONS(request: NextRequest) {
  const id = request.headers.get('x-request-id') || crypto.randomUUID();
  const response = jsonResponse(null, 204, request, id);
  response.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, X-Request-ID');
  response.headers.set('Access-Control-Max-Age', '600');
  return response;
}
