import { IRecipeApiClient } from '../../domain/ports/IRecipeApiClient';

export class GetRecipeDetailUseCase {
  constructor(private readonly recipeApi: IRecipeApiClient) {}

  execute(id: number) {
    return this.recipeApi.getById(id);
  }
}
