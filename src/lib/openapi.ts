export const openapi = {
  openapi: '3.1.0',
  info: {
    title: 'Xoctionary API',
    version: '1.0.0',
    description:
      'An English dictionary REST API for word lookup and search in apps, prototypes and products.',
  },
  servers: [{ url: '/xpi/v1' }],
  paths: {
    '/words/{word}': {
      get: {
        summary: 'Get definitions for an exact word',
        parameters: [{ name: 'word', in: 'path', required: true, schema: { type: 'string' } }],
      },
    },
    '/words': {
      get: {
        summary: 'Search the dictionary',
        parameters: ['search', 'wordtype', 'page', 'limit', 'sort', 'order'].map((name) => ({
          name,
          in: 'query',
          schema: { type: 'string' },
        })),
      },
    },
    '/random': { get: { summary: 'Get a random entry' } },
    '/stats': { get: { summary: 'Get database statistics' } },
    '/health': { get: { summary: 'Check service health' } },
  },
};
