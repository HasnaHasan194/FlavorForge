export interface RecipeSummary {
  id: number;
  title: string;
  image: string;
  summary: string;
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

export interface RecipeNutrition {
  nutrients: Array<{
    name: string;
    amount: number;
    unit: string;
    percentOfDailyNeeds?: number;
  }>;
}

export interface RecipeDetail extends RecipeSummary {
  readyInMinutes: number;
  servings: number;
  ingredients: RecipeIngredient[];
  instructions: RecipeInstruction[];
  nutrition?: RecipeNutrition;
}

export interface RecipeSearchParams {
  query?: string;
  cuisine?: string;
  diet?: string;
  page?: number;
  pageSize?: number;
}

export interface RecipeSearchResult {
  results: RecipeSummary[];
  totalResults: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
