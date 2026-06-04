import { Shield, Mail, Globe, Database, Zap } from 'lucide-react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Signup Risk API — Stop Fake Accounts Before They Register",
  description: "Detect disposable domains, role accounts, fake emails, datacenter IPs, and VPNs. Get a 0–100 fraud risk score with allow/review/block recommendations.",
  alternates: { canonical: `https://apiscout.net/products/signup-risk` },
};

const features = [
  { icon: Mail, title: 'Disposable email detection', description: 'Matches every domain against a community-maintained blocklist of 5,700+ disposable providers including guerrillamail, mailinator, and temporary addresses.' },
  { icon: Shield, title: 'Role account detection', description: 'Flags admin@, info@, support@ and 50+ other role-based account patterns.' },
  { icon: Globe, title: 'MX record validation', description: 'Verifies the email domain has working mail servers before accepting the signup.' },
  { icon: Database, title: 'IP intelligence', description: 'Detects datacenter IPs, VPNs, and proxies to identify potential fraud sources.' },
  { icon: Zap, title: 'Risk scoring (0-100)', description: 'Weighted scoring model with low/medium/high risk levels and allow/review/block recommendations.' },
];

export default function SignupRiskPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900">Signup Risk API</h1>
          <p className="mt-4 text-lg text-zinc-600">
            Score every signup for fraud risk in milliseconds. Keep bots and burner accounts out while letting real users through.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-zinc-200 bg-white p-6">
              <div className="inline-flex rounded-lg bg-zinc-50 p-2 text-zinc-700">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-semibold text-zinc-900">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
