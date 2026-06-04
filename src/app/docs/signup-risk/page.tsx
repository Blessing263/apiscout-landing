
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Signup Risk API — Documentation & Endpoint Reference",
  description: "API reference for signup risk scoring. Check emails and IPs for fraud signals — disposable domains, role accounts, MX records, IP intel, and risk scoring.",
  alternates: { canonical: `https://apiscout.net/docs/signup-risk` },
};
export default function SignupRiskOverviewPage() {
  return (
    <div className="prose max-w-none">
      <h1>Signup Risk API</h1>
      <p className="lead">Score every signup for fraud risk in real time. Detect disposable emails, role accounts, invalid MX records, and datacenter IPs.</p>

      <h2>What it checks</h2>
      <ul>
        <li><strong>Disposable domains:</strong> a community-maintained blocklist of 5,700+ disposable email providers (guerrillamail, mailinator, etc.)</li>
        <li><strong>Free providers:</strong> Gmail, Yahoo, Outlook, and 30+ other free email services — slight risk signal.</li>
        <li><strong>Role accounts:</strong> 50+ patterns like admin@, info@, support@, noreply@.</li>
        <li><strong>MX validation:</strong> Verifies the domain has working mail servers.</li>
        <li><strong>IP intelligence:</strong> Detects datacenter IPs, VPNs, and proxies (when IP is provided).</li>
      </ul>

      <h2>Scoring</h2>
      <table>
        <thead><tr><th>Score Range</th><th>Risk Level</th><th>Recommendation</th></tr></thead>
        <tbody>
          <tr><td>0-39</td><td>Low</td><td>Allow</td></tr>
          <tr><td>40-69</td><td>Medium</td><td>Review</td></tr>
          <tr><td>70-100</td><td>High</td><td>Block</td></tr>
        </tbody>
      </table>

      <h2>Request example</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/signup-risk/check
Content-Type: application/json
Authorization: Bearer sk_live_...

{
  "email": "user@example.com",
  "ip": "203.0.113.1",
  "user_agent": "Mozilla/5.0..."
}`}
      </pre>
    </div>
  );
}
