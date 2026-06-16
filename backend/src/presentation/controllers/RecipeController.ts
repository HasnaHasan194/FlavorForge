import { Request, Response, NextFunction } from 'express';
import { SearchRecipesUseCase } from '../../application/recipes/SearchRecipesUseCase';
import { GetRecipeDetailUseCase } from '../../application/recipes/GetRecipeDetailUseCase';
import { ValidationError } from '../../shared/errors/AppError';
import { MESSAGES } from '../../shared/constants/messages';

export class RecipeController {
  constructor(
    private readonly searchUseCase: SearchRecipesUseCase,
    private readonly detailUseCase: GetRecipeDetailUseCase
  ) {}

  search = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.searchUseCase.execute({
        query: req.query.query as string | undefined,
        cuisine: req.query.cuisine as string | undefined,
        diet: req.query.diet as string | undefined,
        page: Number(req.query.page) || 1,
        pageSize: Number(req.query.pageSize) || 12,
      });
      res.json({ data: result });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(String(req.params.id), 10);
      if (isNaN(id)) {
        throw new ValidationError(MESSAGES.VALIDATION.INVALID_RECIPE_ID);
      }
      const result = await this.detailUseCase.execute(id);
      res.json({ data: result });
    } catch (error) {
      next(error);
    }
  };
}
