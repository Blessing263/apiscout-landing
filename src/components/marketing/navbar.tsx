'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Film, Terminal } from 'lucide-react';

const consumerLinks = [
  { href: '/tools/youtube-transcript', label: 'Transcript Tool', icon: Film },
];

const devLinks = [
  { href: '/for-developers', label: 'For Developers' },
  { href: '/products', label: 'Products' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/docs', label: 'Docs' },
  { href: '/playground', label: 'Playground', icon: Terminal },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Re-check auth on every route change (so signing in and navigating to "/"
  // updates the navbar without a full reload) and whenever an "auth-change"
  // event fires (so login/signup/logout update the navbar instantly, before
  // navigation even completes). The navbar lives in the persistent layout, so
  // a mount-only check would otherwise go stale until the page is reloaded.
  useEffect(() => {
    let cancelled = false;

    function checkAuth() {
      fetch('/api/auth/me', { credentials: 'include' })
        .then((res) => res.json())
        .then((data) => {
          if (cancelled) return;
          const authed = data?.authenticated === true;
          setIsLoggedIn(authed);
          if (authed) {
            fetch('/api/auth/csrf', { credentials: 'include' });
          }
        })
        .catch(() => { if (!cancelled) setIsLoggedIn(false); });
    }

    checkAuth();
    window.addEventListener('apiscout:auth-change', checkAuth);
    return () => {
      cancelled = true;
      window.removeEventListener('apiscout:auth-change', checkAuth);
    };
  }, [pathname]);

  // Sign out via an explicit POST (clears the cookie + blacklists the JWT),
  // then update the navbar instantly and navigate home. A <Link> to the GET
  // route can't be used: Next.js prefetches it (logging the user out in the
  // background) and treats the click as a soft RSC navigation rather than a
  // real one, so the logout never actually takes effect.
  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {
      /* best-effort: clear the UI regardless of a transient network error */
    }
    setIsLoggedIn(false);
    setOpen(false);
    window.dispatchEvent(new Event('apiscout:auth-change'));
    setLoggingOut(false);
    router.push('/');
    router.refresh();
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-xl tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white text-sm font-bold">
            A
          </span>
          APIScout
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {consumerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100"
            >
              {link.icon && <link.icon className="h-3.5 w-3.5" />}
              {link.label}
            </Link>
          ))}

          <div className="h-5 w-px bg-zinc-200" />

          {devLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-900"
            >
              {link.icon && <link.icon className="h-3.5 w-3.5" />}
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <>
              <Link
                href="/account"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
              >
                Account
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-50"
              >
                {loggingOut ? 'Signing out…' : 'Sign Out'}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
                Sign In
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                Get Started Free
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden">
          <div className="mb-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">For You</p>
            {consumerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
                onClick={() => setOpen(false)}
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mb-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">For Developers</p>
            {devLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-sm text-zinc-600"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-zinc-200 pt-4">
            {isLoggedIn ? (
              <>
                <Link
                  href="/account"
                  className="text-sm font-medium text-zinc-600"
                  onClick={() => setOpen(false)}
                >
                  Account
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="rounded-lg border border-zinc-300 px-4 py-2 text-center text-sm font-medium text-zinc-700 disabled:opacity-50"
                >
                  {loggingOut ? 'Signing out…' : 'Sign Out'}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-zinc-600">
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="rounded-lg bg-zinc-900 px-4 py-2 text-center text-sm font-medium text-white"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
