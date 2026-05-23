import { IFavoriteRepository } from '../../domain/ports/IFavoriteRepository';
import { NotFoundError } from '../../shared/errors/AppError';

export class RemoveFavoriteUseCase {
  constructor(private readonly favoriteRepo: IFavoriteRepository) {}

  async execute(userId: string, spoonacularId: number): Promise<void> {
    const exists = await this.favoriteRepo.exists(userId, spoonacularId);
    if (!exists) {
      throw new NotFoundError('Favorite not found');
    }
    await this.favoriteRepo.remove(userId, spoonacularId);
  }
}
