import { z } from 'zod';

export const addFavoriteSchema = z.object({
  spoonacularId: z.number().int().positive(),
  title: z.string().min(1),
  image: z.string().optional().nullable(),
  summary: z.string().optional().nullable(),
});

export const listFavoritesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(50).optional(),
});
