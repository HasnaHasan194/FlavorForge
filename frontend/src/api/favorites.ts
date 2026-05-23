import { apiClient } from './client';
import type { FavoritesListResult, SavedRecipe } from '../types';

/** Full list — used for save-state (★) on search and detail pages. */
export async function listFavorites(): Promise<SavedRecipe[]> {
  const res = await apiClient.get<{ data: SavedRecipe[] }>('/favorites');
  return res.data.data;
}

/** Paginated list — used on the favorites page. */
export async function listFavoritesPaginated(params: {
  page: number;
  pageSize?: number;
}): Promise<FavoritesListResult> {
  const res = await apiClient.get<{ data: FavoritesListResult }>('/favorites', {
    params: { page: params.page, pageSize: params.pageSize ?? 12 },
  });
  return res.data.data;
}

export async function addFavorite(data: {
  spoonacularId: number;
  title: string;
  image?: string | null;
  summary?: string | null;
}): Promise<SavedRecipe> {
  const res = await apiClient.post<{ data: SavedRecipe }>('/favorites', data);
  return res.data.data;
}

export async function removeFavorite(spoonacularId: number): Promise<void> {
  await apiClient.delete(`/favorites/${spoonacularId}`);
}
