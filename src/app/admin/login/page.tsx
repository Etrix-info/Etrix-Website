'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Invalid credentials');
        setLoading(false);
        return;
      }

      // Redirect to leads page (or the page they came from)
      const params = new URLSearchParams(window.location.search);
      const from = params.get('from') || '/admin/leads';
      router.push(from);
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className="text-2xl font-bold text-[var(--foreground)] mb-2"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Admin Login
          </h1>
          <p className="text-[var(--foreground-body)] text-sm">
            Sign in to manage leads and portfolio
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[var(--border)] p-8"
        >
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--foreground)] mb-2"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full px-4 py-3 border-b-2 border-[var(--border)] bg-transparent
                text-[var(--foreground)] text-sm outline-none transition-colors
                focus:border-[var(--accent)]"
              placeholder="admin@example.com"
              suppressHydrationWarning={true}
            />
          </div>

          <div className="mb-8">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--foreground)] mb-2"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full px-4 py-3 border-b-2 border-[var(--border)] bg-transparent
                text-[var(--foreground)] text-sm outline-none transition-colors
                focus:border-[var(--accent)]"
              placeholder="••••••••"
              suppressHydrationWarning={true}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[var(--accent)] text-white font-semibold text-sm
              transition-all hover:bg-[var(--accent-hover)] disabled:opacity-60 disabled:cursor-not-allowed
              flex items-center justify-center gap-2"
            style={{ fontFamily: 'var(--font-sora)' }}
            suppressHydrationWarning={true}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Signing in...
              </>
            ) : (
              'Sign in'
            )}
          </button>
        </form>

        {/* Back link */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-sm text-[var(--foreground-body)] hover:text-[var(--accent)] transition-colors"
          >
            ← Back to website
          </a>
        </div>
      </div>
    </div>
  );
}
