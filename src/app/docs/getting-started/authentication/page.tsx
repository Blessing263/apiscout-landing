
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Authentication — API Keys & Bearer Tokens",
  description: "How to authenticate with the APIScout API using Bearer tokens. Create, manage, and rotate API keys for production use.",
  alternates: { canonical: `https://apiscout.net/docs/getting-started/authentication` },
};
export default function AuthenticationPage() {
  return (
    <div className="prose max-w-none">
      <h1>Authentication</h1>
      <p className="lead">Learn how to authenticate requests to the APIScout API.</p>

      <h2>API Keys</h2>
      <p>
        All product API requests require an API key. You can create keys from your dashboard
        under <strong>API Keys</strong>. Each organization can have multiple keys with different
        modes and scopes.
      </p>

      <h3>Key modes</h3>
      <ul>
        <li><strong>Live keys</strong> — prefixed with <code>sk_live_</code>. Count toward your monthly quota and are billed accordingly.</li>
        <li><strong>Test keys</strong> — prefixed with <code>sk_test_</code>. Free, not counted toward quota, and return sample-like results for signup risk checks.</li>
      </ul>

      <h2>Bearer token</h2>
      <p>
        Pass your API key as a Bearer token in the <code>Authorization</code> header:
      </p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`Authorization: Bearer sk_live_abc123...`}
      </pre>

      <h2>JWT session tokens</h2>
      <p>
        For dashboard and user-facing endpoints (login, signup, API key management, billing),
        the platform uses short-lived JWT tokens set as httpOnly cookies. These are separate
        from API keys and cannot be used to call product endpoints.
      </p>

      <h2>Security best practices</h2>
      <ul>
        <li>Never expose your API key in client-side code, public repositories, or logs.</li>
        <li>Use environment variables to store keys in your application.</li>
        <li>Rotate keys regularly — you can revoke and recreate keys from the dashboard.</li>
        <li>Use test keys during development and switch to live keys in production.</li>
        <li>If a key is compromised, revoke it immediately and create a new one.</li>
      </ul>

      <h2>Scopes</h2>
      <p>
        API keys can be scoped to specific products. When creating a key, you can limit it to
        only the endpoints your application needs. This follows the principle of least privilege.
      </p>
      <ul>
        <li><code>signup_risk:check</code> — Signup risk API</li>
        <li><code>render:screenshot</code>, <code>render:pdf</code> — Rendering API</li>
        <li><code>site_audit:check</code> — Site audit API</li>
        <li><code>youtube:transcript</code> — YouTube transcript API</li>
      </ul>
    </div>
  );
}
