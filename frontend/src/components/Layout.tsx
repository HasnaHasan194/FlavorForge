import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const { isAuthenticated, user, logout, isLoading } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="bg-brown-mid text-cream-light shadow-md border-b border-brown-deep/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight hover:opacity-90 text-cream-light"
          >
            FlavorForge
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link to="/" className="hover:underline text-cream-light/95 hover:text-white">
              Search
            </Link>
            {isAuthenticated && (
              <Link
                to="/favorites"
                className="hover:underline text-cream-light/95 hover:text-white"
              >
                Favorites
              </Link>
            )}
            {!isLoading && (
              <>
                {isAuthenticated ? (
                  <>
                    <span className="text-cream-dark hidden sm:inline">
                      {user?.name || user?.email}
                    </span>
                    <button
                      onClick={() => logout()}
                      className="bg-brown-deep hover:bg-brown text-cream-light px-4 py-1.5 rounded-lg transition shadow-sm"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="hover:underline text-cream-light/95 hover:text-white"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="bg-cream-light text-brown-mid px-4 py-1.5 rounded-lg hover:bg-cream-dark transition font-semibold shadow-sm"
                    >
                      Register
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <Outlet />
      </main>
      <footer className="text-center text-warm-muted text-sm py-6 border-t border-warm-border bg-cream-light/50">
        FlavorForge — Recipe search powered by Spoonacular
      </footer>
    </div>
  );
}
