
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "APIScout terms of service. Usage terms, API key responsibilities, rate limits, billing, cancellation policy, and liability.",
  alternates: { canonical: `https://apiscout.net/legal/terms` },
};
export default function TermsPage() {
  return (
    <section className="px-6 py-24">
      <div className="prose mx-auto max-w-3xl">
        <h1>Terms of Service</h1>
        <p>Last updated: {new Date().getFullYear()}</p>

        <h2>1. Who we are</h2>
        <p>
          APIScout is a trading name of <strong>Pro Outsource Ltd</strong>, a company
          registered in England and Wales (company number <strong>16166040</strong>),
          with its registered office at Unit 82a James Carter Road, Bury St Edmunds,
          England, IP28 7DE. In these terms, &quot;we&quot;, &quot;us&quot; and
          &quot;APIScout&quot; refer to Pro Outsource Ltd. You can contact us at{' '}
          <a href="mailto:support@apiscout.net">support@apiscout.net</a>.
        </p>

        <h2>2. Acceptance of Terms</h2>
        <p>By accessing or using the APIScout service, you agree to be bound by these Terms of Service.</p>

        <h2>3. Description of Service</h2>
        <p>
          APIScout provides API-based and web tools for YouTube transcript extraction and
          AI organization, signup risk assessment, web page rendering, and website auditing.
        </p>

        <h2>4. API Keys and Security</h2>
        <p>You are responsible for maintaining the confidentiality of your API keys. Any activity occurring under your API keys is your responsibility.</p>

        <h2>5. Acceptable Use</h2>
        <p>You agree not to use the service for any unlawful purpose or in violation of any applicable laws. Prohibited uses include scanning private networks, attempting SSRF attacks, or using the rendering service to access unauthorized content.</p>

        <h2>6. Tokens, Billing and Payments</h2>
        <p>
          Paid usage is metered in tokens. Subscription plans include a monthly token
          allotment that resets each billing period and does not roll over; one-time top-up
          packs add tokens to your balance that do not expire. Your monthly allotment is
          spent before any purchased top-up balance. Prices are shown on our pricing page;
          Pro Outsource Ltd is not currently VAT-registered, so prices do not include VAT.
          Payments are processed by Stripe; we do not store your full card details.
        </p>

        <h2>7. Digital Delivery and Cancellation</h2>
        <p>
          Tokens and the services they unlock are digital content supplied immediately. By
          purchasing a subscription or top-up pack and beginning to use it, you expressly
          consent to immediate provision and acknowledge that you lose the statutory 14-day
          right to cancel to the extent the service has been performed and tokens have been
          used. Tokens already consumed are non-refundable. We do not charge for failed or
          unavailable extractions, and tokens reserved for an extraction that fails are
          refunded to your balance automatically. You can cancel a subscription at any time
          from your account; you keep access and any remaining tokens until the end of the
          current billing period.
        </p>

        <h2>8. Rate Limits and Quotas</h2>
        <p>The service is subject to rate limits and usage quotas based on your plan. Once your tokens are exhausted, further metered requests are declined until you top up or your monthly allotment renews.</p>

        <h2>9. Limitation of Liability</h2>
        <p>The service is provided &quot;as is&quot; without warranty of any kind. To the fullest extent permitted by law, Pro Outsource Ltd shall not be liable for any indirect or consequential damages arising from the use of the service. Nothing in these terms limits any liability that cannot be limited under applicable law, including your statutory rights as a consumer.</p>

        <h2>10. Governing Law</h2>
        <p>These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.</p>

        <h2>11. Contact</h2>
        <p>For questions about these terms, contact <a href="mailto:support@apiscout.net">support@apiscout.net</a>.</p>
      </div>
    </section>
  );
}
