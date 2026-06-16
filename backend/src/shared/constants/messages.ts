export const MESSAGES = {
  AUTH: {
    INVALID_EMAIL_OR_PASSWORD: 'Invalid email or password',
    EMAIL_ALREADY_REGISTERED: 'Email is already registered',
    MISSING_AUTH_HEADER: 'Missing or invalid authorization header',
    INVALID_OR_EXPIRED_TOKEN: 'Invalid or expired token',
    TOKEN_EXPIRED: 'Token has expired',
    NOT_AUTHENTICATED: 'Not authenticated',
    LOGGED_OUT_SUCCESS: 'Logged out successfully',
    UNAUTHORIZED: 'Unauthorized',
  },
  VALIDATION: {
    INVALID_EMAIL: 'Invalid email address',
    PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters',
    PASSWORD_REQUIRED: 'Password is required',
    INVALID_RECIPE_ID: 'Invalid recipe ID',
  },
  FAVORITES: {
    ALREADY_IN_FAVORITES: 'Recipe is already in favorites',
    NOT_FOUND: 'Favorite not found',
    REMOVED_SUCCESS: 'Removed from favorites',
  },
  RECIPE: {
    NOT_FOUND: 'Recipe not found',
  },
  EXTERNAL_API: {
    SERVICE_UNAVAILABLE: 'External recipe service unavailable',
    SPOONACULAR_UNREACHABLE: 'Cannot reach Spoonacular API. Check your internet connection.',
    INVALID_API_KEY:
      'Invalid Spoonacular API key. Update SPOONACULAR_API_KEY in backend/.env with your key from https://spoonacular.com/food-api/console',
    QUOTA_EXCEEDED:
      'Recipe API quota exceeded. Wait for daily reset or upgrade your Spoonacular plan.',
    ACCESS_FORBIDDEN: 'Spoonacular API access forbidden. Check your API key permissions.',
    failedAction: (action: string) => `Failed to ${action}`,
    failedActionRetry: (action: string) => `Failed to ${action}. Please try again later.`,
  },
  GENERAL: {
    RESOURCE_NOT_FOUND: 'Resource not found',
    UNEXPECTED_ERROR: 'An unexpected error occurred',
  },
  ENV: {
    API_KEY_REQUIRED: 'SPOONACULAR_API_KEY is required',
    API_KEY_PLACEHOLDER:
      'SPOONACULAR_API_KEY is still a placeholder. Get a free key at https://spoonacular.com/food-api/console and set it in backend/.env',
  },
} as const;
