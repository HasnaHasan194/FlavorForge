import { FormEvent, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorAlert } from '../components/ErrorAlert';
import { getErrorMessage } from '../api/client';
import { showError } from '../lib/toast';

const inputClass =
  'w-full px-5 py-3.5 text-base border border-warm-border rounded-xl bg-cream text-warm-text focus:outline-none focus:ring-2 focus:ring-brown-accent focus:border-brown-soft transition';
const btnPrimary =
  'w-full bg-brown-mid hover:bg-brown-deep text-cream-light py-3.5 text-lg rounded-xl font-medium disabled:opacity-50 transition shadow-sm';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(from);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      showError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="bg-cream-light rounded-2xl shadow-md border border-warm-border p-8 md:p-10">
          <h1 className="text-4xl font-bold text-warm-text mb-2 tracking-tight text-center">
            Welcome back
          </h1>
          <p className="text-warm-muted text-center mb-8">Sign in to save and view your favorite recipes</p>

          {error && (
            <div className="mb-6">
              <ErrorAlert message={error} onDismiss={() => setError('')} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-base font-medium text-brown-mid mb-2">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-brown-mid mb-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" disabled={loading} className={btnPrimary}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>

        <p className="text-center text-warm-muted mt-6 text-base">
          No account?{' '}
          <Link
            to="/register"
            className="text-brown-mid hover:text-brown-deep hover:underline font-medium"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
