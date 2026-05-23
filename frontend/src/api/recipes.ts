import { apiClient } from './client';
import type { RecipeDetail, RecipeSearchResult } from '../types';

export interface SearchParams {
  query?: string;
  cuisine?: string;
  diet?: string;
  page?: number;
  pageSize?: number;
}

export async function searchRecipes(params: SearchParams): Promise<RecipeSearchResult> {
  const res = await apiClient.get<{ data: RecipeSearchResult }>('/recipes/search', {
    params,
  });
  return res.data.data;
}

export async function getRecipeDetail(id: number): Promise<RecipeDetail> {
  const res = await apiClient.get<{ data: RecipeDetail }>(`/recipes/${id}`);
  return res.data.data;
}
