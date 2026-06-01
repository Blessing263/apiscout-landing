'use client';

import { useEffect, useRef } from 'react';
import { readConsent } from './cookie-consent';

/** GA4 measurement ID. Set via NEXT_PUBLIC_GA4_ID in your environment. */
const GA4_ID: string = process.env['NEXT_PUBLIC_GA4_ID'] ?? '';

/** Google Ads conversion ID. Set via NEXT_PUBLIC_ADS_ID when configured. */
const ADS_ID: string = process.env['NEXT_PUBLIC_ADS_ID'] ?? '';

/**
 * Loads the Google tag (gtag.js) only after cookie consent. For repeat
 * visitors who already accepted, the tag loads immediately on hydration.
 * For first-time visitors, it waits for the `cookie-consent` custom event
 * dispatched by the consent banner.
 *
 * Tags: GA4 (`G-…`) always fires on consent; Google Ads (`AW-…`) only
 * if NEXT_PUBLIC_ADS_ID is configured.
 */
export function GoogleTag() {
  const loaded = useRef(false);

  useEffect(() => {
    function inject() {
      if (loaded.current) return;
      loaded.current = true;

      const gaScript = document.createElement('script');
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
      gaScript.async = true;
      document.head.appendChild(gaScript);

      const inline = document.createElement('script');
      inline.textContent = [
        'window.dataLayer=window.dataLayer||[];',
        'function gtag(){dataLayer.push(arguments)};',
        'gtag("js",new Date());',
        `gtag("config","${GA4_ID}");`,
        ADS_ID ? `gtag("config","${ADS_ID}");` : '',
      ].join('\n');
      document.head.appendChild(inline);

      // Expose conversion helper for page-level code
      (window as unknown as Record<string, unknown>).apiscout_track_conversion = (label: string) => {
        const w = window as unknown as Record<string, unknown>;
        const gtagFn = w.gtag;
        if (typeof gtagFn === 'function') {
          const gtag = gtagFn as (...args: unknown[]) => void;
          if (ADS_ID) gtag('event', 'conversion', { send_to: `${ADS_ID}/${label}` });
          gtag('event', label);
        }
      };
    }

    // Consent already given in a previous visit — load immediately.
    if (readConsent() === 'accepted') {
      inject();
    }

    // First-time visitor: wait for the consent banner.
    function onConsent(e: Event) {
      const detail = (e as CustomEvent).detail as { analytics?: boolean };
      if (detail?.analytics) inject();
    }
    window.addEventListener('cookie-consent', onConsent);
    return () => window.removeEventListener('cookie-consent', onConsent);
  }, []);

  if (!GA4_ID) return null;
  return null; // Renders nothing; gtag is injected via DOM APIs above.
}

export { GA4_ID, ADS_ID };
