import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { prisma } from './config/prisma';
import { PrismaUserRepository } from './infrastructure/persistence/PrismaUserRepository';
import { PrismaAccessTokenRepository } from './infrastructure/persistence/PrismaAccessTokenRepository';
import { PrismaFavoriteRepository } from './infrastructure/persistence/PrismaFavoriteRepository';
import { BcryptPasswordHasher } from './infrastructure/security/BcryptPasswordHasher';
import { SpoonacularRecipeApiClient } from './infrastructure/external/SpoonacularRecipeApiClient';
import { RegisterUserUseCase } from './application/auth/RegisterUserUseCase';
import { LoginUserUseCase } from './application/auth/LoginUserUseCase';
import { LogoutUserUseCase } from './application/auth/LogoutUserUseCase';
import { GetCurrentUserUseCase } from './application/auth/GetCurrentUserUseCase';
import { SearchRecipesUseCase } from './application/recipes/SearchRecipesUseCase';
import { GetRecipeDetailUseCase } from './application/recipes/GetRecipeDetailUseCase';
import { ListFavoritesUseCase } from './application/favorites/ListFavoritesUseCase';
import { AddFavoriteUseCase } from './application/favorites/AddFavoriteUseCase';
import { RemoveFavoriteUseCase } from './application/favorites/RemoveFavoriteUseCase';
import { AuthController } from './presentation/controllers/AuthController';
import { RecipeController } from './presentation/controllers/RecipeController';
import { FavoriteController } from './presentation/controllers/FavoriteController';
import { createRoutes } from './presentation/routes';
import { errorHandler } from './presentation/middleware/errorHandler';

const userRepo = new PrismaUserRepository(prisma);
const tokenRepo = new PrismaAccessTokenRepository(prisma);
const favoriteRepo = new PrismaFavoriteRepository(prisma);
const passwordHasher = new BcryptPasswordHasher();
const recipeApi = new SpoonacularRecipeApiClient();

const registerUseCase = new RegisterUserUseCase(userRepo, tokenRepo, passwordHasher);
const loginUseCase = new LoginUserUseCase(userRepo, tokenRepo, passwordHasher);
const logoutUseCase = new LogoutUserUseCase(tokenRepo);
const getCurrentUserUseCase = new GetCurrentUserUseCase();
const searchRecipesUseCase = new SearchRecipesUseCase(recipeApi);
const getRecipeDetailUseCase = new GetRecipeDetailUseCase(recipeApi);
const listFavoritesUseCase = new ListFavoritesUseCase(favoriteRepo);
const addFavoriteUseCase = new AddFavoriteUseCase(favoriteRepo);
const removeFavoriteUseCase = new RemoveFavoriteUseCase(favoriteRepo);

const authController = new AuthController(
  registerUseCase,
  loginUseCase,
  logoutUseCase,
  getCurrentUserUseCase
);
const recipeController = new RecipeController(searchRecipesUseCase, getRecipeDetailUseCase);
const favoriteController = new FavoriteController(
  listFavoritesUseCase,
  addFavoriteUseCase,
  removeFavoriteUseCase
);

const app = express();

app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json());

app.use('/api', createRoutes(authController, recipeController, favoriteController, tokenRepo));
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`FlavorForge API running at http://localhost:${env.PORT}/api`);
});
