import { Search, Code, FileJson, Globe, Map } from 'lucide-react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Site Audit API — Test Any Website's Technology Stack & SEO",
  description: "Detect 20+ technologies, extract SEO metadata and OG/Twitter cards, parse JSON-LD structured data, and discover robots.txt directives from any public URL. Includes SEO issue warnings.",
  alternates: { canonical: `https://apiscout.net/products/site-audit` },
};

const features = [
  { icon: Code, title: 'Technology detection', description: 'Identifies 20+ frameworks, CMS platforms, analytics providers, CDNs, and web servers across any website.' },
  { icon: Globe, title: 'SEO metadata & issues', description: 'Extracts title, description, OG tags, and Twitter cards. Generates actionable SEO warnings for missing or suboptimal tags.' },
  { icon: Map, title: 'robots.txt & sitemap discovery', description: 'Finds robots.txt directives and discovers XML sitemap URLs for comprehensive site coverage.' },
  { icon: FileJson, title: 'JSON-LD structured data', description: 'Extracts and parses JSON-LD structured data blocks for rich search results and knowledge graph data.' },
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
