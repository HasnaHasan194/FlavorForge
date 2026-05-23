import { SavedRecipe } from '../../domain/entities/SavedRecipe';
import { IFavoriteRepository } from '../../domain/ports/IFavoriteRepository';

export interface FavoritesPaginatedResult {
  results: ReturnType<SavedRecipe['toJSON']>[];
  totalResults: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export class ListFavoritesUseCase {
  constructor(private readonly favoriteRepo: IFavoriteRepository) {}

  /** Returns all favorites (used by save-state checks across the app). */
  async executeAll(userId: string) {
    const { items } = await this.favoriteRepo.listByUser(userId);
    return items.map((f) => f.toJSON());
  }

  /** Returns a paginated slice for the favorites page. */
  async executePaginated(
    userId: string,
    page: number,
    pageSize: number
  ): Promise<FavoritesPaginatedResult> {
    const { items, total } = await this.favoriteRepo.listByUser(userId, {
      page,
      pageSize,
    });

    return {
      results: items.map((f) => f.toJSON()),
      totalResults: total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    };
  }
}
