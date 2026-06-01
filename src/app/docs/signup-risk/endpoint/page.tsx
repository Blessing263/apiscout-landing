
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Signup Risk Endpoint — POST /v1/signup-risk/check",
  description: "Complete reference for the signup risk API endpoint. Request fields, response signals, risk score meaning, rate limits, and code examples.",
  alternates: { canonical: `https://apiscout.net/docs/signup-risk/endpoint` },
};
export default function SignupRiskEndpointPage() {
  return (
    <div className="prose max-w-none">
      <h1>Signup Risk — Endpoint Reference</h1>
      <p className="lead">Complete reference for the signup risk check endpoint.</p>

      <h2>POST /v1/signup-risk/check</h2>
      <p>Score a signup attempt for fraud risk using email validation and optional IP intelligence.</p>

      <h3>Request</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/signup-risk/check
Content-Type: application/json
Authorization: Bearer sk_live_...

{
  "email": "user@example.com",
  "ip": "203.0.113.1",
  "user_agent": "Mozilla/5.0 ...",
  "metadata": {
    "signup_source": "web"
  }
}`}
      </pre>

      <h3>Parameters</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Field</th>
            <th className="text-left">Type</th>
            <th className="text-left">Required</th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>email</code></td>
            <td>string</td>
            <td>Yes</td>
            <td>Email address to evaluate</td>
          </tr>
          <tr>
            <td><code>ip</code></td>
            <td>string</td>
            <td>No</td>
            <td>IPv4 or IPv6 address for IP intelligence</td>
          </tr>
          <tr>
            <td><code>user_agent</code></td>
            <td>string</td>
            <td>No</td>
            <td>Browser user agent string</td>
          </tr>
          <tr>
            <td><code>metadata</code></td>
            <td>object</td>
            <td>No</td>
            <td>Arbitrary key-value pairs for your reference</td>
          </tr>
        </tbody>
      </table>

      <h3>Response (200)</h3>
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
      "provided": true,
      "is_datacenter": false,
      "is_vpn_or_proxy": false,
      "country": "US"
    }
  },
  "reasons": [
    "Email domain has valid MX records.",
    "IP address is not from a known datacenter or VPN."
  ],
  "usage": {
    "meter": "signup_risk_checks",
    "counted": 1
  }
}`}
      </pre>

      <h3>Error responses</h3>
      <ul>
        <li><code>400</code> — Validation error (invalid email, missing required fields)</li>
        <li><code>401</code> — Missing or invalid API key</li>
        <li><code>429</code> — Rate limit or quota exceeded</li>
      </ul>
    </div>
  );
}
