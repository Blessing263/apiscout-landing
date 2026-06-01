import { Search, Code, FileJson, Globe, Map } from 'lucide-react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Site Audit API — Test Any Website's Technology Stack & SEO",
  description: "Detect 100+ technologies, extract SEO metadata, parse structured data, and discover robots.txt directives from any public URL.",
  alternates: { canonical: `https://apiscout.net/products/site-audit` },
};

const features = [
  { icon: Code, title: 'Technology detection', description: 'Identifies frameworks, CMS, analytics, CDNs, and 100+ other technologies powering any website.' },
  { icon: Globe, title: 'SEO metadata extraction', description: 'Extracts title, description, Open Graph tags, Twitter cards, and canonical URLs.' },
  { icon: Map, title: 'robots.txt & sitemap discovery', description: 'Finds and parses robots.txt directives, discovers XML sitemaps and their contents.' },
  { icon: FileJson, title: 'Structured data parsing', description: 'Extracts JSON-LD, Microdata, and RDFa structured data for rich search results.' },
];

export default function SiteAuditPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-xl bg-amber-50 p-3 text-amber-600">
            <Search className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900">Site Audit API</h1>
          <p className="mt-4 text-lg text-zinc-600">
            Audit any website for technology stack, SEO health, and structured data. Perfect for competitive analysis and site monitoring.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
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
