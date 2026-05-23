import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { searchRecipes } from '../api/recipes';
import { useDebounce } from '../hooks/useDebounce';
import { useFavorites } from '../hooks/useFavorites';
import { RecipeCard } from '../components/RecipeCard';
import { RecipeCardSkeleton } from '../components/RecipeCardSkeleton';
import { ErrorAlert } from '../components/ErrorAlert';
import { Pagination } from '../components/Pagination';
import { getErrorMessage } from '../api/client';
import { showError } from '../lib/toast';

const CUISINES = ['', 'italian', 'mexican', 'indian', 'chinese', 'american', 'french'];
const DIETS = ['', 'vegetarian', 'vegan', 'gluten free', 'ketogenic', 'paleo'];

const inputClass =
  'px-4 py-2.5 border border-warm-border rounded-lg bg-cream-light text-warm-text focus:outline-none focus:ring-2 focus:ring-brown-accent focus:border-brown-soft transition';
const btnPrimary =
  'bg-brown-mid hover:bg-brown-deep text-cream-light px-6 py-2.5 rounded-lg font-medium transition shadow-sm';

export function SearchPage() {
  const { isAuthenticated, isSaved, toggleFavorite, isMutating } = useFavorites();
  const [searchParams, setSearchParams] = useSearchParams();
  const [queryInput, setQueryInput] = useState(searchParams.get('query') || '');
  const debouncedQuery = useDebounce(queryInput);

  const page = Number(searchParams.get('page')) || 1;
  const cuisine = searchParams.get('cuisine') || '';
  const diet = searchParams.get('diet') || '';

  const activeQuery = searchParams.get('query') || debouncedQuery;

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ['recipes', 'search', activeQuery, cuisine, diet, page],
    queryFn: () =>
      searchRecipes({
        query: activeQuery || undefined,
        cuisine: cuisine || undefined,
        diet: diet || undefined,
        page,
        pageSize: 12,
      }),
    staleTime: 60_000,
    enabled: activeQuery.length > 0 || !!cuisine || !!diet,
  });

  const updateParams = (updates: Record<string, string>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    if (!updates.page) next.set('page', '1');
    setSearchParams(next);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ query: queryInput, page: '1' });
  };

  const setPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(newPage));
    setSearchParams(next);
  };

  const hasSearch = activeQuery.length > 0 || !!cuisine || !!diet;
  const linkClass = 'text-brown-mid hover:text-brown-deep hover:underline font-medium';

  useEffect(() => {
    if (error) {
      showError(getErrorMessage(error));
    }
  }, [error]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-warm-text mb-2 tracking-tight">Discover Recipes</h1>
      <p className="text-warm-muted mb-2">Search thousands of recipes by keyword, cuisine, or diet.</p>
      {isAuthenticated ? (
        <p className="text-warm-muted text-sm mb-6">
          Click ☆ on a recipe to save it to your{' '}
          <Link to="/favorites" className={linkClass}>
            favorites
          </Link>
          .
        </p>
      ) : (
        <p className="text-warm-muted text-sm mb-6">
          <Link to="/login" className={linkClass}>
            Sign in
          </Link>{' '}
          to save recipes to your personal favorites collection.
        </p>
      )}

      <form
        onSubmit={handleSearch}
        className="bg-cream-light rounded-2xl shadow-sm border border-warm-border p-5 mb-8 space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Search recipes (e.g. pasta, chicken)..."
            className={`flex-1 ${inputClass}`}
          />
          <button type="submit" className={btnPrimary}>
            Search
          </button>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={cuisine}
            onChange={(e) => updateParams({ cuisine: e.target.value, page: '1' })}
            className={`flex-1 ${inputClass}`}
          >
            <option value="">All cuisines</option>
            {CUISINES.filter(Boolean).map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
          <select
            value={diet}
            onChange={(e) => updateParams({ diet: e.target.value, page: '1' })}
            className={`flex-1 ${inputClass}`}
          >
            <option value="">All diets</option>
            {DIETS.filter(Boolean).map((d) => (
              <option key={d} value={d}>
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </form>

      {error && (
        <div className="mb-6">
          <ErrorAlert message={getErrorMessage(error)} onDismiss={() => refetch()} />
        </div>
      )}

      {!hasSearch && (
        <p className="text-warm-muted text-center py-12">
          Enter a keyword or select a filter to start searching.
        </p>
      )}

      {hasSearch && (isLoading || isFetching) && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      )}

      {hasSearch && !isLoading && data && (
        <>
          <p className="text-warm-muted text-sm mb-4">
            {data.totalResults.toLocaleString()} results found
          </p>
          {data.results.length === 0 ? (
            <p className="text-warm-muted text-center py-12">
              No recipes found. Try different keywords.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.results.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  showFavoriteButton={isAuthenticated}
                  isSaved={isSaved(recipe.id)}
                  favoriteLoading={isMutating}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onPageChange={setPage}
            isLoading={isFetching}
          />
        </>
      )}
    </div>
  );
}
