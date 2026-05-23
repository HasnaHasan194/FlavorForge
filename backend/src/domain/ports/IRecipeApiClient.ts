import {
  RecipeDetail,
  RecipeSearchParams,
  RecipeSearchResult,
} from '../entities/Recipe';

export interface IRecipeApiClient {
  search(params: RecipeSearchParams): Promise<RecipeSearchResult>;
  getById(id: number): Promise<RecipeDetail>;
}
