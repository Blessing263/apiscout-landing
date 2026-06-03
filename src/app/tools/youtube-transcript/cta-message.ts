export type ErrorCta = 'signup' | 'upgrade' | 'signin' | 'buy' | null;

export interface ErrorMessage {
  message: string;
  cta: Exclude<ErrorCta, null>;
}

/**
 * A 429 can mean different things depending on who's calling:
 *   - rate_limited     → anonymous visitor hit the 5/day per-IP limit
 *   - quota_exceeded   → signed-in account used its monthly tokens
 *   - billing_past_due → signed-in account with an overdue invoice
 *
 * The backend distinguishes these via `error.code`. The caller also tells us
 * whether the user is currently signed in so the fallback message and CTA
 * match the audience — telling a signed-in user to "create a free account"
 * when they already have one is hostile.
 */
export function classify429(
  errorCode: string | undefined,
  signedIn: boolean,
): ErrorMessage {
  if (errorCode === 'quota_exceeded') {
    return {
      message: "You've used your full monthly transcript quota. Upgrade your plan for more.",
      cta: 'upgrade',
    };
  }
  if (errorCode === 'billing_past_due') {
    return {
      message: 'Your billing is past due. Update your payment method to keep extracting transcripts.',
      cta: 'upgrade',
    };
  }
  if (signedIn) {
    // Unexpected 429 for a signed-in user — don't tell them to "create a free
    // account" (they have one). Send them to a fix-it path instead.
    return {
      message: "You're being rate-limited. Try again in a moment, or check your account.",
      cta: 'buy',
    };
  }
  // Anonymous fallback — user is hitting the 5/day IP limit.
  return {
    message: 'You have used all 5 free transcripts today. Create a free account for 25 more per month.',
    cta: 'signup',
  };
}
