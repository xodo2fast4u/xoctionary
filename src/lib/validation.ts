import { z } from 'zod';

export const wordSchema = z
  .string()
  .trim()
  .min(1)
  .max(64)
  .regex(/^[A-Za-z][A-Za-z0-9' ]*$/);

export const searchSchema = z.object({
  search: z.string().trim().max(64).optional(),
  wordtype: z
    .string()
    .trim()
    .max(20)
    .regex(/^[A-Za-z ]*$/)
    .optional(),
  page: z.coerce.number().int().min(1).max(100000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(['word', 'wordtype']).default('word'),
  order: z.enum(['asc', 'desc']).default('asc'),
});
