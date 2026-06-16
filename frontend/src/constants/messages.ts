export const MESSAGES = {
  AUTH: {
    LOGGED_IN_SUCCESS: 'Logged in successfully',
    ACCOUNT_CREATED_SUCCESS: 'Account created successfully',
    LOGGED_OUT_SUCCESS: 'Logged out successfully',
    HOOK_OUTSIDE_PROVIDER: 'useAuth must be used within AuthProvider',
  },
  FAVORITES: {
    SAVED_SUCCESS: 'Recipe saved to favorites',
    REMOVED_SUCCESS: 'Removed from favorites',
  },
  RECIPE: {
    NOT_FOUND: 'Recipe not found',
  },
  API: {
    UNEXPECTED_ERROR: 'An unexpected error occurred',
    unreachable: (baseUrl: string) =>
      `Cannot reach the API at ${baseUrl}. Start the backend with: cd backend && npm run dev`,
  },
} as const;
