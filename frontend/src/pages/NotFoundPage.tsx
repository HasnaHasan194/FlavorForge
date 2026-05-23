import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-warm-text">404</h1>
      <p className="text-warm-muted mt-2 mb-6">Page not found</p>
      <Link
        to="/"
        className="inline-block bg-brown-mid text-cream-light px-6 py-2.5 rounded-lg hover:bg-brown-deep transition shadow-sm font-medium"
      >
        Go Home
      </Link>
    </div>
  );
}
