import axios, { AxiosError } from 'axios';
import { env } from '../../config/env';
import {
  RecipeDetail,
  RecipeIngredient,
  RecipeInstruction,
  RecipeSearchParams,
  RecipeSearchResult,
  RecipeSummary,
} from '../../domain/entities/Recipe';
import { IRecipeApiClient } from '../../domain/ports/IRecipeApiClient';
import { AppError, ExternalApiError, NotFoundError } from '../../shared/errors/AppError';

const BASE_URL = 'https://api.spoonacular.com';

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

interface SpoonacularErrorBody {
  status?: string;
  message?: string;
  code?: number;
}

export class SpoonacularRecipeApiClient implements IRecipeApiClient {
  private readonly client = axios.create({
    baseURL: BASE_URL,
    timeout: 20000,
  });

  private getAuthParams() {
    return { apiKey: env.SPOONACULAR_API_KEY };
  }

  async search(params: RecipeSearchParams): Promise<RecipeSearchResult> {
    const page = params.page ?? 1;
    const pageSize = Math.min(params.pageSize ?? 12, 20);
    const offset = (page - 1) * pageSize;

    try {
      const { data } = await this.client.get('/recipes/complexSearch', {
        params: {
          ...this.getAuthParams(),
          query: params.query?.trim() || undefined,
          cuisine: params.cuisine?.trim() || undefined,
          diet: params.diet?.trim() || undefined,
          number: pageSize,
          offset,
          // false = 1 point per search on free tier; true costs ~1 point per result
          addRecipeInformation: false,
          fillIngredients: false,
        },
      });

      const results: RecipeSummary[] = (data.results ?? []).map(
        (r: { id: number; title: string; image: string; summary?: string }) => ({
          id: r.id,
          title: r.title,
          image: r.image || '',
          summary: r.summary ? stripHtml(r.summary) : '',
        })
      );

      const totalResults = data.totalResults ?? 0;
      const totalPages = Math.max(1, Math.ceil(totalResults / pageSize));

      return { results, totalResults, page, pageSize, totalPages };
    } catch (error) {
      throw this.mapError(error, 'search recipes');
    }
  }

  async getById(id: number): Promise<RecipeDetail> {
    try {
      const { data } = await this.client.get(`/recipes/${id}/information`, {
        params: {
          ...this.getAuthParams(),
          includeNutrition: true,
        },
      });

      const ingredients: RecipeIngredient[] = (data.extendedIngredients ?? []).map(
        (ing: { name: string; amount: number; unit: string; original: string }) => ({
          name: ing.name,
          amount: ing.amount,
          unit: ing.unit,
          original: ing.original,
        })
      );

      const instructions: RecipeInstruction[] = [];
      const analyzed = data.analyzedInstructions?.[0]?.steps ?? [];
      for (const step of analyzed) {
        instructions.push({ number: step.number, step: step.step });
      }
      if (instructions.length === 0 && data.instructions) {
        instructions.push({
          number: 1,
          step: stripHtml(data.instructions),
        });
      }

      return {
        id: data.id,
        title: data.title,
        image: data.image,
        summary: data.summary ? stripHtml(data.summary) : '',
        readyInMinutes: data.readyInMinutes ?? 0,
        servings: data.servings ?? 0,
        ingredients,
        instructions,
        nutrition: data.nutrition
          ? {
              nutrients: (data.nutrition.nutrients ?? []).map(
                (n: {
                  name: string;
                  amount: number;
                  unit: string;
                  percentOfDailyNeeds?: number;
                }) => ({
                  name: n.name,
                  amount: n.amount,
                  unit: n.unit,
                  percentOfDailyNeeds: n.percentOfDailyNeeds,
                })
              ),
            }
          : undefined,
      };
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundError('Recipe not found');
      }
      throw this.mapError(error, 'fetch recipe details');
    }
  }

  private mapError(error: unknown, action: string): AppError {
    if (!axios.isAxiosError(error)) {
      if (error instanceof Error && error.message.includes('ENOTFOUND')) {
        return new ExternalApiError('Cannot reach Spoonacular API. Check your internet connection.');
      }
      return new ExternalApiError(`Failed to ${action}`);
    }

    const status = error.response?.status;
    const body = error.response?.data as SpoonacularErrorBody | string | undefined;
    const spoonacularMessage =
      typeof body === 'object' && body?.message
        ? body.message
        : typeof body === 'string'
          ? body
          : undefined;

    console.error(`[Spoonacular] ${action} failed`, {
      status,
      message: spoonacularMessage ?? error.message,
    });

    switch (status) {
      case 401:
        return new ExternalApiError(
          'Invalid Spoonacular API key. Update SPOONACULAR_API_KEY in backend/.env with your key from https://spoonacular.com/food-api/console'
        );
      case 402:
      case 429:
        return new ExternalApiError(
          'Recipe API quota exceeded. Wait for daily reset or upgrade your Spoonacular plan.'
        );
      case 403:
        return new ExternalApiError(
          spoonacularMessage ?? 'Spoonacular API access forbidden. Check your API key permissions.'
        );
      default:
        return new ExternalApiError(
          spoonacularMessage ?? `Failed to ${action}. Please try again later.`
        );
    }
  }
}
