import { IFavoriteRepository } from '../../domain/ports/IFavoriteRepository';
import { ConflictError } from '../../shared/errors/AppError';

export interface AddFavoriteInput {
  userId: string;
  spoonacularId: number;
  title: string;
  image?: string | null;
  summary?: string | null;
}

export class AddFavoriteUseCase {
  constructor(private readonly favoriteRepo: IFavoriteRepository) {}

  async execute(input: AddFavoriteInput) {
    const exists = await this.favoriteRepo.exists(input.userId, input.spoonacularId);
    if (exists) {
      throw new ConflictError('Recipe is already in favorites');
    }

    const saved = await this.favoriteRepo.add({
      userId: input.userId,
      spoonacularId: input.spoonacularId,
      title: input.title,
      image: input.image,
      summary: input.summary,
    });

    return saved.toJSON();
  }
}
