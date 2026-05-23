import { Link } from 'react-router-dom';
import type { RecipeSummary } from '../types';
import { FavoriteButton } from './FavoriteButton';

interface RecipeCardProps {
  recipe: RecipeSummary;
  showFavoriteButton?: boolean;
  isSaved?: boolean;
  favoriteLoading?: boolean;
  onToggleFavorite?: (
    recipe: RecipeSummary,
    e: React.MouseEvent
  ) => void;
}

export function RecipeCard({
  recipe,
  showFavoriteButton = false,
  isSaved = false,
  favoriteLoading = false,
  onToggleFavorite,
}: RecipeCardProps) {
  const summary =
    recipe.summary.length > 120 ? recipe.summary.slice(0, 120) + '…' : recipe.summary;

  return (
    <article className="bg-cream-light rounded-2xl shadow-sm border border-warm-border overflow-hidden hover:shadow-lg hover:border-brown-soft/40 transition-all duration-300 group flex flex-col">
      <div className="relative">
        <Link to={`/recipes/${recipe.id}`}>
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-48 object-cover group-hover:scale-[1.02] transition duration-300"
            loading="lazy"
          />
        </Link>
        {showFavoriteButton && onToggleFavorite && (
          <FavoriteButton
            recipe={recipe}
            isSaved={isSaved}
            isLoading={favoriteLoading}
            onToggle={onToggleFavorite}
          />
        )}
      </div>
      <Link to={`/recipes/${recipe.id}`} className="p-4 flex-1 block">
        <h3 className="font-semibold text-lg text-warm-text line-clamp-2 group-hover:text-brown-mid transition">
          {recipe.title}
        </h3>
        {summary && <p className="text-warm-muted text-sm mt-2 line-clamp-3">{summary}</p>}
      </Link>
    </article>
  );
}
