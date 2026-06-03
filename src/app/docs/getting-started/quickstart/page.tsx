
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Quickstart — Your First API Call in 5 Minutes",
  description: "Get your first APIScout API call working in under five minutes. Sign up, create an API key, and make a request with cURL or Node.js.",
  alternates: { canonical: `https://apiscout.net/docs/getting-started/quickstart` },
};
export default function QuickstartPage() {
  return (
    <div className="prose max-w-none">
      <h1>Quickstart</h1>
      <p className="lead">Make your first API call in under 5 minutes.</p>

      <h2>Step 1: Create an account</h2>
      <p>Sign up at the dashboard to get your free API key. The Free plan gives you 25 tokens per month — each API call costs 1 token, regardless of which product you use.</p>

      <h2>Step 2: Get your API key</h2>
      <p>After signing up, go to the API Keys page in your dashboard and create a key. You will see the full key <strong>only once</strong> — copy and store it securely. Live keys start with <code>sk_live_</code> and test keys start with <code>sk_test_</code>.</p>

      <h2>Step 3: Make a request</h2>
      <p>Use the key as a Bearer token in the Authorization header:</p>

      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/signup-risk/check \\
  -H "Authorization: Bearer sk_test_your_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{"email": "user@example.com"}'`}
      </pre>

      <h2>Step 4: Handle the response</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "id": "sr_abc123",
  "risk_score": 15,
  "risk_level": "low",
  "recommendation": "allow",
  "signals": {
    "email": {
      "domain": "example.com",
      "is_disposable": false,
      "is_free_provider": false,
      "is_role_account": false,
      "mx_valid": true
    },
    "ip": {
      "provided": false,
      "is_datacenter": false,
      "is_vpn_or_proxy": false,
      "country": null
    }
  },
  "reasons": ["Email domain has valid MX records and no risk signals detected."]
}`}
      </pre>

      <h2>Next steps</h2>
      <ul>
        <li>Explore the <a href="/playground">API Playground</a> to test endpoints live.</li>
        <li>Read the <a href="/docs/getting-started/authentication">Authentication guide</a> for details on API key management.</li>
        <li>Check out the <a href="/docs/signup-risk">Signup Risk API</a> documentation.</li>
      </ul>
    </div>
  );
}
