'use client';

import { useEffect, useState } from 'react';

const CONSENT_KEY = 'apiscout_cookie_consent';

type ConsentState = 'unset' | 'accepted' | 'declined';

/** Returns the current consent state. Safe for SSR. */
function readConsent(): ConsentState {
  if (typeof window === 'undefined') return 'unset';
  const val = window.localStorage.getItem(CONSENT_KEY);
  if (val === 'accepted' || val === 'declined') return val;
  return 'unset';
}

function writeConsent(state: ConsentState) {
  window.localStorage.setItem(CONSENT_KEY, state);
}

/** PECR-compliant cookie consent banner. No analytics or marketing tags fire
 *  until the user explicitly accepts. Essential cookies (session, CSRF) are
 *  exempt and always set.
 *
 *  Dispatches a `cookie-consent` custom event on accept/decline so the gtag
 *  loader (and any downstream consumers) can start or stop tracking.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false); // SSR-safe default

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage synchronously on mount is intentional
    if (readConsent() === 'unset') setVisible(true);
  }, []);

  function accept() {
    writeConsent('accepted');
    setVisible(false);
    window.dispatchEvent(new CustomEvent('cookie-consent', { detail: { analytics: true } }));
  }

  function decline() {
    writeConsent('declined');
    setVisible(false);
    window.dispatchEvent(new CustomEvent('cookie-consent', { detail: { analytics: false } }));
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-xl rounded-2xl border border-zinc-300 bg-white px-6 py-4 shadow-xl sm:bottom-6 sm:left-auto sm:right-6 sm:w-[28rem] sm:px-6">
      <p className="text-sm text-zinc-700">
        We use cookies to understand how visitors use APIScout and to measure the
        effectiveness of our marketing — never for third-party ad tracking. No
        personal data is shared.{' '}
        <a href="/legal/privacy" className="font-medium text-zinc-900 underline">
          Privacy policy
        </a>
        .
      </p>
      <div className="mt-3 flex gap-3">
        <button
          type="button"
          onClick={accept}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={decline}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

/** Re-export the consent reader so other components can check state. */
export { readConsent };
