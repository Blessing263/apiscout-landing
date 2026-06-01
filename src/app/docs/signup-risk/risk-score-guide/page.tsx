
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Risk Score Guide — Understanding the 0–100 Fraud Score",
  description: "How the signup risk score is calculated. Disposable, free provider, role account, MX validation, and IP signal weights explained.",
  alternates: { canonical: `https://apiscout.net/docs/signup-risk/risk-score-guide` },
};
export default function RiskScoreGuidePage() {
  return (
    <div className="prose max-w-none">
      <h1>Risk Score Guide</h1>
      <p className="lead">Understand how risk scores are calculated and how to interpret the results.</p>

      <h2>Scoring model</h2>
      <p>
        The signup risk API uses a weighted scoring model that evaluates multiple signals
        to produce a risk score from 0 (safe) to 100 (high risk). Each signal contributes
        to the total based on its reliability and correlation with fraudulent behavior.
      </p>

      <h2>Risk levels</h2>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Level</th>
            <th className="text-left">Score Range</th>
            <th className="text-left">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">low</span></td>
            <td>0–30</td>
            <td>No significant risk signals detected. Safe to allow.</td>
          </tr>
          <tr>
            <td><span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">medium</span></td>
            <td>31–60</td>
            <td>Some risk signals present. Review before allowing.</td>
          </tr>
          <tr>
            <td><span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">high</span></td>
            <td>61–100</td>
            <td>Multiple strong risk signals. Recommend blocking.</td>
          </tr>
        </tbody>
      </table>

      <h2>Recommendations</h2>
      <ul>
        <li><strong>allow</strong> — Risk score 0–30. The signup appears legitimate.</li>
        <li><strong>review</strong> — Risk score 31–60. Some signals warrant manual inspection.</li>
        <li><strong>block</strong> — Risk score 61–100. Likely fraudulent; block the signup.</li>
      </ul>

      <h2>Signal weights</h2>
      <p>Each signal contributes a weighted portion to the total score:</p>
      <ul>
        <li><strong>Disposable email</strong> — High weight. Disposable domains are the strongest single indicator of throwaway accounts.</li>
        <li><strong>Invalid MX records</strong> — High weight. Domains without working mail servers cannot receive email.</li>
        <li><strong>Role account</strong> — Medium weight. Accounts like admin@ or info@ suggest non-individual use.</li>
        <li><strong>Free email provider</strong> — Low weight. Free providers alone are not suspicious but contribute in combination.</li>
        <li><strong>Datacenter IP</strong> — High weight. IPs from cloud/hosting providers often indicate bots or proxies.</li>
        <li><strong>VPN/proxy IP</strong> — Medium weight. VPNs can be legitimate but are commonly used for fraud.</li>
      </ul>

      <h2>Example scenarios</h2>

      <h3>Low risk — Corporate email with valid MX</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "risk_score": 5,
  "risk_level": "low",
  "recommendation": "allow",
  "reasons": ["Email domain has valid MX records."]
}`}
      </pre>

      <h3>High risk — Disposable email from datacenter IP</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "risk_score": 85,
  "risk_level": "high",
  "recommendation": "block",
  "reasons": [
    "Email domain is a known disposable provider.",
    "IP address belongs to a datacenter range.",
    "Email domain has no MX records."
  ]
}`}
      </pre>

      <h2>Customizing thresholds</h2>
      <p>
        The default thresholds (low: 0–30, medium: 31–60, high: 61–100) work for most
        applications. If your application has different risk tolerance, you can use the
        raw <code>risk_score</code> value to set your own thresholds.
      </p>
    </div>
  );
}
