import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addFavorite, listFavorites, removeFavorite } from '../api/favorites';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/client';
import { showError, showSuccess } from '../lib/toast';
import type { RecipeSummary } from '../types';

export function useFavorites() {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ['favorites'],
    queryFn: listFavorites,
    enabled: isAuthenticated,
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ['favorites'] });

  const saveMutation = useMutation({
    mutationFn: (recipe: Pick<RecipeSummary, 'id' | 'title' | 'image' | 'summary'>) =>
      addFavorite({
        spoonacularId: recipe.id,
        title: recipe.title,
        image: recipe.image,
        summary: recipe.summary,
      }),
    onSuccess: () => {
      invalidate();
      showSuccess('Recipe saved to favorites');
    },
    onError: (err) => showError(getErrorMessage(err)),
  });

  const removeMutation = useMutation({
    mutationFn: (spoonacularId: number) => removeFavorite(spoonacularId),
    onSuccess: () => {
      invalidate();
      showSuccess('Removed from favorites');
    },
    onError: (err) => showError(getErrorMessage(err)),
  });

  const isSaved = (spoonacularId: number) =>
    favorites.some((f) => f.spoonacularId === spoonacularId);

  const toggleFavorite = (
    recipe: Pick<RecipeSummary, 'id' | 'title' | 'image' | 'summary'>,
    e?: React.MouseEvent
  ) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!isAuthenticated) return;
    if (isSaved(recipe.id)) {
      removeMutation.mutate(recipe.id);
    } else {
      saveMutation.mutate(recipe);
    }
  };

  return {
    favorites,
    isLoading,
    isSaved,
    toggleFavorite,
    isMutating: saveMutation.isPending || removeMutation.isPending,
    isAuthenticated,
    saveError: saveMutation.error ?? removeMutation.error,
  };
}
