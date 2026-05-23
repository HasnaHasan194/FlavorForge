import { Router, Request, Response } from 'express';
import { AuthController } from '../controllers/AuthController';
import { RecipeController } from '../controllers/RecipeController';
import { FavoriteController } from '../controllers/FavoriteController';
import { createAuthMiddleware } from '../middleware/authMiddleware';
import { validateBody, validateQuery } from '../middleware/validate';
import { registerSchema, loginSchema } from '../dtos/auth.dto';
import { searchRecipesSchema } from '../dtos/recipe.dto';
import { addFavoriteSchema, listFavoritesQuerySchema } from '../dtos/favorite.dto';
import { IAccessTokenRepository } from '../../domain/ports/IAccessTokenRepository';

export function createRoutes(
  authController: AuthController,
  recipeController: RecipeController,
  favoriteController: FavoriteController,
  tokenRepo: IAccessTokenRepository
): Router {
  const router = Router();
  const authenticate = createAuthMiddleware(tokenRepo);

  router.get('/health', (_req: Request, res: Response) => {
    res.json({ data: { status: 'ok' } });
  });

  router.post('/auth/register', validateBody(registerSchema), authController.register);
  router.post('/auth/login', validateBody(loginSchema), authController.login);
  router.post('/auth/logout', authenticate, authController.logout);
  router.get('/auth/me', authenticate, authController.me);

  router.get(
    '/recipes/search',
    validateQuery(searchRecipesSchema),
    recipeController.search
  );
  router.get('/recipes/:id', recipeController.getById);

  router.get(
    '/favorites',
    authenticate,
    validateQuery(listFavoritesQuerySchema),
    favoriteController.list
  );
  router.post(
    '/favorites',
    authenticate,
    validateBody(addFavoriteSchema),
    favoriteController.add
  );
  router.delete('/favorites/:spoonacularId', authenticate, favoriteController.remove);

  return router;
}
