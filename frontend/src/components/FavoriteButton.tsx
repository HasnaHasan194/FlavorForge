import type { RecipeSummary } from '../types';

interface FavoriteButtonProps {
  recipe: Pick<RecipeSummary, 'id' | 'title' | 'image' | 'summary'>;
  isSaved: boolean;
  isLoading?: boolean;
  onToggle: (recipe: Pick<RecipeSummary, 'id' | 'title' | 'image' | 'summary'>, e: React.MouseEvent) => void;
  className?: string;
}

export function FavoriteButton({
  recipe,
  isSaved,
  isLoading,
  onToggle,
  className = '',
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => onToggle(recipe, e)}
      disabled={isLoading}
      aria-label={isSaved ? 'Remove from favorites' : 'Save to favorites'}
      title={isSaved ? 'Remove from favorites' : 'Save to favorites'}
      className={`absolute top-2 right-2 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition disabled:opacity-50 ${
        isSaved
          ? 'bg-brown-accent text-cream-light hover:bg-brown-mid'
          : 'bg-cream-light/95 text-brown-mid hover:bg-cream-light hover:text-brown-accent border border-warm-border'
      } ${className}`}
    >
      <span className="text-lg leading-none">{isSaved ? '★' : '☆'}</span>
    </button>
  );
}
