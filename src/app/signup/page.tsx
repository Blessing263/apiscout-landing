'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GoogleSignInButton } from '@/components/auth/google-signin-button';

// Where to go after sign-up. Honours a ?next= same-site path (the pricing/account
// flows redirect here) and rejects anything else to avoid open redirects.
function postAuthDestination(): string {
  if (typeof window === 'undefined') return '/';
  const next = new URLSearchParams(window.location.search).get('next');
  if (next && next.startsWith('/') && !next.startsWith('//')) return next;
  return '/';
}

/** Fire a conversion event if gtag is loaded (consent was given). Safe no-op otherwise. */
function trackSignup() {
  try {
    const w = window as unknown as Record<string, unknown>;
    const fn = w.apiscout_track_conversion;
    if (typeof fn === 'function') fn('signup');
  } catch { /* analytics must never break the user flow */ }
}

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orgName, setOrgName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [csrfToken, setCsrfToken] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    // Await before any setState so this effect never sets state synchronously
    // (react-hooks/set-state-in-effect). Prefer a freshly minted server token,
    // falling back to an existing cookie value.
    void (async () => {
      let fetched: string | null = null;
      try {
        const res = await fetch('/api/auth/csrf', { credentials: 'include' });
        const data = (await res.json()) as { token: string };
        fetched = data.token;
      } catch {
        fetched = null;
      }
      if (!active) return;
      const cookie = document.cookie.match(/(?:^|;\s*)csrf_token=([^;]*)/)?.[1]?.trim() ?? null;
      const token = fetched ?? cookie;
      if (token) setCsrfToken(token);
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (csrfToken) headers['X-CSRF-Token'] = csrfToken;

      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          email: email.toLowerCase(),
          password,
          name,
          organization_name: orgName,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error?.message ?? 'Signup failed.');
        setLoading(false);
        return;
      }

      window.dispatchEvent(new Event('apiscout:auth-change'));
      trackSignup();
      router.push(postAuthDestination());
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  async function handleGoogleSuccess(idToken: string) {
    setError('');
    setLoading(true);

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (csrfToken) headers['X-CSRF-Token'] = csrfToken;

      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers,
        body: JSON.stringify({ id_token: idToken }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error?.message ?? 'Google sign-up failed.');
        setLoading(false);
        return;
      }

      window.dispatchEvent(new Event('apiscout:auth-change'));
      trackSignup();
      router.push(postAuthDestination());
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-sm font-bold text-white">
            A
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-zinc-900">Create your account</h1>
          <p className="mt-1 text-sm text-zinc-600">Start with 25 free tokens every month</p>
        </div>

        <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}

          <GoogleSignInButton
            onSuccess={handleGoogleSuccess}
            onError={setError}
            loading={loading}
            setLoading={setLoading}
          />

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-zinc-200" />
            <span className="text-xs text-zinc-400">or sign up with email</span>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-zinc-700">Name</label>
              <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none" />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-700">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none" />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zinc-700">Password</label>
              <input id="password" type="password" required minLength={12} value={password} onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none" />
              <p className="mt-1 text-xs text-zinc-400">At least 12 characters</p>
            </div>

            <div>
              <label htmlFor="orgName" className="block text-sm font-medium text-zinc-700">Organization Name</label>
              <input id="orgName" type="text" required value={orgName} onChange={(e) => setOrgName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-zinc-500">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-zinc-900 hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
