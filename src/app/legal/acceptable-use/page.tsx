
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description: "APIScout acceptable use policy. Prohibited uses, content restrictions, and reporting abuse.",
  alternates: { canonical: `https://apiscout.net/legal/acceptable-use` },
};
export default function AcceptableUsePage() {
  return (
    <section className="px-6 py-24">
      <div className="prose mx-auto max-w-3xl">
        <h1>Acceptable Use Policy</h1>
        <p>Last updated: {new Date().getFullYear()}</p>
        <h2>Prohibited Activities</h2>
        <ul>
          <li>Using the rendering service to access or scan internal/private networks (SSRF attacks)</li>
          <li>Submitting malware, phishing content, or illegal material to our APIs</li>
          <li>Attempting to bypass rate limits or quota enforcement</li>
          <li>Reselling or redistributing the API without written permission</li>
          <li>Using the service in a way that violates applicable laws or regulations</li>
        </ul>
        <h2>Enforcement</h2>
        <p>Violations of this policy may result in immediate suspension of API access. We reserve the right to investigate and take appropriate action against any account found to be in violation.</p>
        <h2>Reporting Abuse</h2>
        <p>To report abuse or suspicious activity, contact abuse@apiscout.net.</p>
      </div>
    </section>
  );
}
