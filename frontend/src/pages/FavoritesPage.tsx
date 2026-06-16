import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { listFavoritesPaginated, removeFavorite } from '../api/favorites';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorAlert } from '../components/ErrorAlert';
import { Pagination } from '../components/Pagination';
import { getErrorMessage } from '../api/client';
import { showError, showSuccess } from '../lib/toast';
import { MESSAGES } from '../constants/messages';

export function FavoritesPage() {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ['favorites', 'paginated', page],
    queryFn: () => listFavoritesPaginated({ page, pageSize: 12 }),
  });

  const removeMutation = useMutation({
    mutationFn: (spoonacularId: number) => removeFavorite(spoonacularId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      showSuccess(MESSAGES.FAVORITES.REMOVED_SUCCESS);
    },
    onError: (err) => showError(getErrorMessage(err)),
  });

  useEffect(() => {
    if (error) {
      showError(getErrorMessage(error));
    }
  }, [error]);

  const setPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(newPage));
    setSearchParams(next);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorAlert message={getErrorMessage(error)} onDismiss={() => refetch()} />;
  }

  const favorites = data?.results ?? [];
  const totalResults = data?.totalResults ?? 0;

  return (
    <div>
      <h1 className="text-3xl font-bold text-warm-text mb-2 tracking-tight">My Favorites</h1>
      <p className="text-warm-muted mb-8">
        Your personal collection of saved recipes (stored in your account).
      </p>

      {totalResults === 0 ? (
        <div className="text-center py-16 bg-cream-light rounded-2xl border border-warm-border shadow-sm">
          <p className="text-warm-muted mb-4">No saved recipes yet.</p>
          <Link
            to="/"
            className="inline-block bg-brown-mid text-cream-light px-6 py-2.5 rounded-lg hover:bg-brown-deep transition shadow-sm font-medium"
          >
            Browse Recipes
          </Link>
        </div>
      ) : (
        <>
          <p className="text-warm-muted text-sm mb-4">
            {totalResults} saved recipe{totalResults !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-cream-light rounded-2xl shadow-sm border border-warm-border overflow-hidden flex flex-col hover:shadow-md transition"
              >
                {recipe.image && (
                  <Link to={`/recipes/${recipe.spoonacularId}`}>
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-40 object-cover"
                    />
                  </Link>
                )}
                <div className="p-4 flex flex-col flex-1">
                  <Link
                    to={`/recipes/${recipe.spoonacularId}`}
                    className="font-semibold text-lg text-warm-text hover:text-brown-mid transition"
                  >
                    {recipe.title}
                  </Link>
                  {recipe.summary && (
                    <p className="text-warm-muted text-sm mt-2 line-clamp-2 flex-1">
                      {recipe.summary.slice(0, 100)}…
                    </p>
                  )}
                  <button
                    onClick={() => removeMutation.mutate(recipe.spoonacularId)}
                    disabled={removeMutation.isPending}
                    className="mt-4 text-brown-accent hover:text-brown-deep text-sm font-medium disabled:opacity-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          {data && (
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              onPageChange={setPage}
              isLoading={isFetching}
            />
          )}
        </>
      )}
    </div>
  );
}
