import { Response, NextFunction } from 'express';
import { ListFavoritesUseCase } from '../../application/favorites/ListFavoritesUseCase';
import { AddFavoriteUseCase } from '../../application/favorites/AddFavoriteUseCase';
import { RemoveFavoriteUseCase } from '../../application/favorites/RemoveFavoriteUseCase';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { UnauthorizedError } from '../../shared/errors/AppError';
import { MESSAGES } from '../../shared/constants/messages';

export class FavoriteController {
  constructor(
    private readonly listUseCase: ListFavoritesUseCase,
    private readonly addUseCase: AddFavoriteUseCase,
    private readonly removeUseCase: RemoveFavoriteUseCase
  ) {}

  list = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) throw new UnauthorizedError();

      const page = req.query.page ? Number(req.query.page) : undefined;
      const pageSize = req.query.pageSize ? Number(req.query.pageSize) : undefined;

      if (page !== undefined || pageSize !== undefined) {
        const result = await this.listUseCase.executePaginated(
          req.user.id,
          page ?? 1,
          pageSize ?? 12
        );
        res.json({ data: result });
      } else {
        const favorites = await this.listUseCase.executeAll(req.user.id);
        res.json({ data: favorites });
      }
    } catch (error) {
      next(error);
    }
  };

  add = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) throw new UnauthorizedError();
      const favorite = await this.addUseCase.execute({
        userId: req.user.id,
        ...req.body,
      });
      res.status(201).json({ data: favorite });
    } catch (error) {
      next(error);
    }
  };

  remove = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) throw new UnauthorizedError();
      const spoonacularId = parseInt(String(req.params.spoonacularId), 10);
      await this.removeUseCase.execute(req.user.id, spoonacularId);
      res.json({ data: { message: MESSAGES.FAVORITES.REMOVED_SUCCESS } });
    } catch (error) {
      next(error);
    }
  };
}
