export default function TermsPage() {
  return (
    <section className="px-6 py-24">
      <div className="prose mx-auto max-w-3xl">
        <h1>Terms of Service</h1>
        <p>Last updated: {new Date().getFullYear()}</p>
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using the APIScout service, you agree to be bound by these Terms of Service.</p>
        <h2>2. Description of Service</h2>
        <p>APIScout provides API-based services for signup risk assessment, web page rendering, and website auditing.</p>
        <h2>3. API Keys and Security</h2>
        <p>You are responsible for maintaining the confidentiality of your API keys. Any activity occurring under your API keys is your responsibility.</p>
        <h2>4. Acceptable Use</h2>
        <p>You agree not to use the service for any unlawful purpose or in violation of any applicable laws. Prohibited uses include scanning private networks, attempting SSRF attacks, or using the rendering service to access unauthorized content.</p>
        <h2>5. Rate Limits and Quotas</h2>
        <p>The service is subject to rate limits and usage quotas based on your plan. Exceeding these limits may result in request throttling or billing for overage.</p>
        <h2>6. Limitation of Liability</h2>
        <p>The service is provided &quot;as is&quot; without warranty of any kind. APIScout shall not be liable for any damages arising from the use of the service.</p>
        <h2>7. Contact</h2>
        <p>For questions about these terms, contact support@apiscout.net.</p>
      </div>
    </section>
  );
}
