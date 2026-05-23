export function RecipeCardSkeleton() {
  return (
    <div className="bg-cream-light rounded-2xl shadow-sm border border-warm-border overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-cream-dark" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-cream-dark rounded w-3/4" />
        <div className="h-4 bg-cream-dark rounded w-full" />
        <div className="h-4 bg-cream-dark rounded w-2/3" />
      </div>
    </div>
  );
}
