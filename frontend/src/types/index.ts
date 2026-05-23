export interface User {
  id: string;
  email: string;
  name: string | null;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface RecipeSummary {
  id: number;
  title: string;
  image: string;
  summary: string;
}

export interface RecipeSearchResult {
  results: RecipeSummary[];
  totalResults: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
  original: string;
}

export interface RecipeInstruction {
  number: number;
  step: string;
}

export interface RecipeDetail extends RecipeSummary {
  readyInMinutes: number;
  servings: number;
  ingredients: RecipeIngredient[];
  instructions: RecipeInstruction[];
  nutrition?: {
    nutrients: Array<{
      name: string;
      amount: number;
      unit: string;
      percentOfDailyNeeds?: number;
    }>;
  };
}

export interface SavedRecipe {
  id: string;
  spoonacularId: number;
  title: string;
  image: string | null;
  summary: string | null;
  savedAt: string;
}

export interface FavoritesListResult {
  results: SavedRecipe[];
  totalResults: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
  };
}
