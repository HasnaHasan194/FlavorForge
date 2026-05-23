import { RecipeSearchParams } from '../../domain/entities/Recipe';
import { IRecipeApiClient } from '../../domain/ports/IRecipeApiClient';

export class SearchRecipesUseCase {
  constructor(private readonly recipeApi: IRecipeApiClient) {}

  execute(params: RecipeSearchParams) {
    return this.recipeApi.search(params);
  }
}
