'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { getPlanInfo } from '@three-api/shared';
import type { PlanName } from '@three-api/shared';
import {
  Loader2,
  KeyRound,
  CreditCard,
  Copy,
  Check,
  ShieldAlert,
  Plus,
  Trash2,
} from 'lucide-react';

interface AccountUser {
  email: string;
  name: string;
}

interface WalletInfo {
  enabled: boolean;
  plan?: PlanName;
  balance?: {
    wallet: number;
    allotment_included: number;
    allotment_used: number;
    allotment_remaining: number;
    available: number;
  };
}

interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  mode: string;
  last_used_at: string | null;
  revoked_at: string | null;
  created_at: string;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [wallet, setWallet] = useState<WalletInfo | null>(null);
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Billing portal
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);

  // API key creation
  const [keyName, setKeyName] = useState('');
  const [keyMode, setKeyMode] = useState<'live' | 'test'>('live');
  const [creating, setCreating] = useState(false);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [newSecret, setNewSecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const [signingOut, setSigningOut] = useState(false);

  const loadKeys = useCallback(async () => {
    const res = await fetch('/api/keys', { credentials: 'include' });
    if (res.ok) {
      const data = (await res.json()) as { api_keys?: ApiKey[] };
      setKeys(data.api_keys ?? []);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        const meRes = await fetch('/api/auth/me', { credentials: 'include' });
        const me = meRes.ok ? await meRes.json() : { authenticated: false };
        if (!me?.authenticated) {
          window.location.href = '/login?next=/account';
          return;
        }
        if (cancelled) return;
        setUser({ email: me.user?.email ?? '', name: me.user?.name ?? '' });

        // Ensure a CSRF cookie exists for subsequent mutations (portal/keys).
        await fetch('/api/auth/csrf', { credentials: 'include' }).catch(() => {});

        const [walletRes] = await Promise.all([
          fetch('/api/wallet', { credentials: 'include' }),
          loadKeys(),
        ]);
        if (cancelled) return;
        if (walletRes.ok) {
          setWallet((await walletRes.json()) as WalletInfo);
        }
      } catch {
        if (!cancelled) setLoadError('Could not load your account. Please refresh the page.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, [loadKeys]);

  async function openBillingPortal() {
    setPortalError(null);
    setPortalBusy(true);
    try {
      const res = await fetch('/api/billing/portal', { method: 'POST', credentials: 'include' });
      const data = (await res.json().catch(() => ({}))) as { portal_url?: string; error?: { message?: string } };
      if (res.ok && data.portal_url) {
        window.location.href = data.portal_url;
        return;
      }
      setPortalError(data.error?.message ?? 'Could not open billing. Choose a plan first, then try again.');
    } catch {
      setPortalError('Could not open billing. Please try again.');
    } finally {
      setPortalBusy(false);
    }
  }

  async function createKey(e: React.FormEvent) {
    e.preventDefault();
    setKeyError(null);
    setNewSecret(null);
    setCopied(false);
    if (keyName.trim().length === 0) {
      setKeyError('Give the key a name so you can recognise it later.');
      return;
    }
    setCreating(true);
    try {
      const res = await fetch('/api/keys', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: keyName.trim(), mode: keyMode }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        secret?: string;
        error?: { message?: string };
      };
      if (res.ok && data.secret) {
        setNewSecret(data.secret);
        setKeyName('');
        await loadKeys();
        return;
      }
      setKeyError(data.error?.message ?? 'Could not create the key. Please try again.');
    } catch {
      setKeyError('Could not create the key. Please try again.');
    } finally {
      setCreating(false);
    }
  }

  async function revokeKey(id: string) {
    setKeyError(null);
    setRevokingId(id);
    try {
      const res = await fetch(`/api/keys/${id}`, { method: 'DELETE', credentials: 'include' });
      if (res.ok) {
        await loadKeys();
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
        setKeyError(data.error?.message ?? 'Could not revoke the key. Please try again.');
      }
    } catch {
      setKeyError('Could not revoke the key. Please try again.');
    } finally {
      setRevokingId(null);
    }
  }

  async function copySecret() {
    if (!newSecret) return;
    try {
      await navigator.clipboard.writeText(newSecret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be unavailable; the secret is still visible to copy manually */
    }
  }

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {
      /* best-effort */
    }
    window.dispatchEvent(new Event('apiscout:auth-change'));
    window.location.href = '/';
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
      </div>
    );
  }

  const planName = wallet?.plan ?? 'free';
  const plan = getPlanInfo(planName);
  const activeKeys = keys.filter((k) => !k.revoked_at);
  const revokedKeys = keys.filter((k) => k.revoked_at);

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Account</h1>
            {user?.email && (
              <p className="mt-1 text-sm text-zinc-500">
                Signed in as <span className="font-medium text-zinc-700">{user.email}</span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="shrink-0 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-50"
          >
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>

        {loadError && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {loadError}
          </div>
        )}

        {/* Plan + billing */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center gap-2 text-zinc-900">
            <CreditCard className="h-5 w-5" />
            <h2 className="text-lg font-semibold">Plan &amp; billing</h2>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-2xl font-bold text-zinc-900">{plan.label}</p>
              {wallet?.enabled && wallet.balance ? (
                <p className="mt-1 text-sm text-zinc-600">
                  {wallet.balance.available.toLocaleString()} tokens available
                  <span className="text-zinc-400">
                    {' '}
                    ({wallet.balance.allotment_remaining.toLocaleString()} monthly +{' '}
                    {wallet.balance.wallet.toLocaleString()} top-up)
                  </span>
                </p>
              ) : (
                <p className="mt-1 text-sm text-zinc-500">
                  {planName === 'free'
                    ? 'Free plan — 25 tokens per month.'
                    : 'Subscription active.'}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/pricing"
                className="rounded-xl border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-400"
              >
                {planName === 'free' ? 'Choose a plan' : 'Buy more tokens'}
              </Link>
              <button
                type="button"
                onClick={openBillingPortal}
                disabled={portalBusy}
                className="flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-60"
              >
                {portalBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                Manage billing
              </button>
            </div>
          </div>

          {portalError && <p className="mt-3 text-sm text-red-600">{portalError}</p>}
        </div>

        {/* API keys */}
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center gap-2 text-zinc-900">
            <KeyRound className="h-5 w-5" />
            <h2 className="text-lg font-semibold">API keys</h2>
          </div>
          <p className="mt-1 text-sm text-zinc-500">
            Use a key to call the API directly. Keep it secret — treat it like a password.
          </p>

          {/* One-time secret reveal */}
          {newSecret && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <ShieldAlert className="h-4 w-4" />
                Copy your new key now — it won&apos;t be shown again.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <code className="flex-1 overflow-x-auto rounded-lg border border-emerald-200 bg-white px-3 py-2 font-mono text-sm text-zinc-800">
                  {newSecret}
                </code>
                <button
                  type="button"
                  onClick={copySecret}
                  className="flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          )}

          {/* Create form */}
          <form onSubmit={createKey} className="mt-4 flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[12rem]">
              <label htmlFor="keyName" className="block text-xs font-medium text-zinc-600">
                Key name
              </label>
              <input
                id="keyName"
                type="text"
                value={keyName}
                maxLength={100}
                onChange={(e) => setKeyName(e.target.value)}
                placeholder="e.g. Production server"
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="keyMode" className="block text-xs font-medium text-zinc-600">
                Mode
              </label>
              <select
                id="keyMode"
                value={keyMode}
                onChange={(e) => setKeyMode(e.target.value === 'test' ? 'test' : 'live')}
                className="mt-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none"
              >
                <option value="live">Live</option>
                <option value="test">Test</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={creating}
              className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-60"
            >
              {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              Create key
            </button>
          </form>
          {keyError && <p className="mt-2 text-sm text-red-600">{keyError}</p>}

          {/* Key list */}
          <div className="mt-6 divide-y divide-zinc-100">
            {activeKeys.length === 0 && revokedKeys.length === 0 && (
              <p className="py-4 text-sm text-zinc-400">No API keys yet.</p>
            )}
            {activeKeys.map((key) => (
              <div key={key.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900">
                    {key.name}
                    <span className="ml-2 rounded bg-zinc-100 px-1.5 py-0.5 text-xs font-normal text-zinc-500">
                      {key.mode}
                    </span>
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">
                    {key.prefix}…&nbsp;·&nbsp;created {formatDate(key.created_at)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => revokeKey(key.id)}
                  disabled={revokingId === key.id}
                  className="flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-red-300 hover:text-red-600 disabled:opacity-50"
                >
                  {revokingId === key.id ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                  Revoke
                </button>
              </div>
            ))}
            {revokedKeys.map((key) => (
              <div key={key.id} className="flex items-center justify-between gap-4 py-3 opacity-60">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-500 line-through">{key.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-400">{key.prefix}…</p>
                </div>
                <span className="shrink-0 rounded bg-zinc-100 px-2 py-1 text-xs text-zinc-500">Revoked</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
