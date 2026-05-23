import { z } from 'zod';

export const searchRecipesSchema = z.object({
  query: z.string().optional(),
  cuisine: z.string().optional(),
  diet: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(20).default(12),
});
