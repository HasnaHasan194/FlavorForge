import { SavedRecipe } from '../entities/SavedRecipe';

export interface AddFavoriteData {
  userId: string;
  spoonacularId: number;
  title: string;
  image?: string | null;
  summary?: string | null;
}

export interface FavoriteListResult {
  items: SavedRecipe[];
  total: number;
}

export interface IFavoriteRepository {
  listByUser(userId: string, pagination?: { page: number; pageSize: number }): Promise<FavoriteListResult>;
  add(data: AddFavoriteData): Promise<SavedRecipe>;
  remove(userId: string, spoonacularId: number): Promise<void>;
  exists(userId: string, spoonacularId: number): Promise<boolean>;
}
