interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export function Pagination({ page, totalPages, onPageChange, isLoading }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1 || isLoading}
        className="px-4 py-2 rounded-lg border border-warm-border bg-cream-light text-brown-mid hover:bg-cream-dark disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
      >
        Previous
      </button>
      <span className="text-warm-muted text-sm font-medium">
        Page {page} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages || isLoading}
        className="px-4 py-2 rounded-lg border border-warm-border bg-cream-light text-brown-mid hover:bg-cream-dark disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
      >
        Next
      </button>
    </div>
  );
}
