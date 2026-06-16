import { IFavoriteRepository } from '../../domain/ports/IFavoriteRepository';
import { NotFoundError } from '../../shared/errors/AppError';
import { MESSAGES } from '../../shared/constants/messages';

export class RemoveFavoriteUseCase {
  constructor(private readonly favoriteRepo: IFavoriteRepository) {}

  async execute(userId: string, spoonacularId: number): Promise<void> {
    const exists = await this.favoriteRepo.exists(userId, spoonacularId);
    if (!exists) {
      throw new NotFoundError(MESSAGES.FAVORITES.NOT_FOUND);
    }
    await this.favoriteRepo.remove(userId, spoonacularId);
  }
}
