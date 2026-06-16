import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { getRecipeDetail } from '../api/recipes';
import { useFavorites } from '../hooks/useFavorites';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorAlert } from '../components/ErrorAlert';
import { getErrorMessage } from '../api/client';
import { showError } from '../lib/toast';
import { MESSAGES } from '../constants/messages';

const linkClass = 'text-brown-mid hover:text-brown-deep hover:underline font-medium';
const cardClass = 'bg-cream-light rounded-2xl shadow-sm border border-warm-border p-6';

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const recipeId = Number(id);
  const { isAuthenticated, isSaved, toggleFavorite, isMutating, saveError } =
    useFavorites();

  const { data: recipe, isLoading, error } = useQuery({
    queryKey: ['recipes', 'detail', recipeId],
    queryFn: () => getRecipeDetail(recipeId),
    enabled: !isNaN(recipeId),
    staleTime: 120_000,
  });

  useEffect(() => {
    if (error) {
      showError(getErrorMessage(error) || MESSAGES.RECIPE.NOT_FOUND);
    }
  }, [error]);

  useEffect(() => {
    if (saveError) {
      showError(getErrorMessage(saveError));
    }
  }, [saveError]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="space-y-4">
        <ErrorAlert message={getErrorMessage(error) || MESSAGES.RECIPE.NOT_FOUND} />
        <Link to="/" className={linkClass}>
          ← Back to search
        </Link>
      </div>
    );
  }

  const saved = isSaved(recipeId);

  return (
    <article>
      <Link to="/" className={`${linkClass} text-sm mb-4 inline-block`}>
        ← Back to search
      </Link>

      <div className="bg-cream-light rounded-2xl shadow-sm border border-warm-border overflow-hidden">
        <div className="md:flex">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full md:w-96 h-64 md:h-auto object-cover"
          />
          <div className="p-6 flex-1">
            <h1 className="text-3xl font-bold text-warm-text tracking-tight">{recipe.title}</h1>
            <div className="flex flex-wrap gap-4 mt-3 text-warm-muted text-sm">
              <span>⏱ {recipe.readyInMinutes} min</span>
              <span>🍽 {recipe.servings} servings</span>
            </div>
            {recipe.summary && (
              <p className="mt-4 text-warm-text/90 leading-relaxed">{recipe.summary}</p>
            )}
            {isAuthenticated ? (
              <button
                onClick={() => toggleFavorite(recipe)}
                disabled={isMutating}
                className={`mt-4 px-5 py-2 rounded-lg font-medium transition shadow-sm ${
                  saved
                    ? 'bg-cream-dark text-brown-mid hover:bg-warm-border border border-warm-border'
                    : 'bg-brown-mid text-cream-light hover:bg-brown-deep'
                } disabled:opacity-50`}
              >
                {isMutating ? 'Saving...' : saved ? '★ Saved — Remove' : '☆ Save to Favorites'}
              </button>
            ) : (
              <p className="mt-4 text-sm text-warm-muted">
                <Link to="/login" className={linkClass}>
                  Log in
                </Link>{' '}
                to save this recipe to your favorites collection.
              </p>
            )}
            {saveError && (
              <p className="mt-2 text-warm-error-text text-sm">{getErrorMessage(saveError)}</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <section className={cardClass}>
          <h2 className="text-xl font-semibold text-warm-text mb-4">Ingredients</h2>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li
                key={i}
                className="text-warm-text/90 text-sm border-b border-warm-border pb-2 last:border-0"
              >
                {ing.original}
              </li>
            ))}
          </ul>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold text-warm-text mb-4">Instructions</h2>
          <ol className="space-y-4">
            {recipe.instructions.map((step) => (
              <li key={step.number} className="flex gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-brown-mid text-cream-light text-sm flex items-center justify-center font-bold">
                  {step.number}
                </span>
                <p className="text-warm-text/90 text-sm leading-relaxed">{step.step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {recipe.nutrition && recipe.nutrition.nutrients.length > 0 && (
        <section className={`${cardClass} mt-8`}>
          <h2 className="text-xl font-semibold text-warm-text mb-4">Nutrition</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {recipe.nutrition.nutrients.slice(0, 12).map((n) => (
              <div key={n.name} className="bg-cream rounded-lg p-3 text-center border border-warm-border/60">
                <p className="text-xs text-warm-muted uppercase">{n.name}</p>
                <p className="font-semibold text-warm-text">
                  {Math.round(n.amount)}
                  {n.unit}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
