import Link from 'next/link';
import { Film, Shield, Image, Search, Zap, Terminal, ArrowRight, FileText } from 'lucide-react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "API Products — YouTube Transcripts, Signup Risk, Rendering, Site Audit",
  description: "Four developer APIs in one platform. Extract YouTube transcripts, score signup fraud, capture screenshots and PDFs, and audit any website.",
  alternates: { canonical: `https://apiscout.net/products` },
};

const consumerTools = [
  { href: '/tools/youtube-transcript', icon: Film, title: 'YouTube Transcript Tool', desc: 'Paste a YouTube link and get the transcript instantly. No sign-up, no API key — just the text. AI-organized notes included.', color: 'text-red-600 bg-red-50', badge: 'No sign-up needed', cta: 'Try it free' },
];

const developerApis = [
  { href: '/products/youtube', icon: Film, title: 'YouTube Transcript API', desc: 'Extract transcripts programmatically. Supports AI organization, multiple URL formats, SRT/VTT export, and API key authentication.', color: 'text-red-600 bg-red-50' },
  { href: '/products/content-extraction', icon: FileText, title: 'Content Extraction API', desc: 'Convert any URL into clean Markdown. JavaScript-rendered pages, article isolation, and optional AI organization.', color: 'text-violet-600 bg-violet-50' },
  { href: '/products/signup-risk', icon: Shield, title: 'Signup Risk API', desc: 'Score signups for fraud risk in milliseconds. Detect disposable emails, datacenter IPs, and invalid MX records.', color: 'text-blue-600 bg-blue-50' },
  { href: '/products/rendering', icon: Image, title: 'Rendering API', desc: 'Screenshots and PDFs from any URL. Custom viewports, full-page capture, and network idle waiting.', color: 'text-emerald-600 bg-emerald-50' },
  { href: '/products/site-audit', icon: Search, title: 'Site Audit API', desc: 'Technology stack detection, SEO analysis, structured data extraction, and sitemap discovery.', color: 'text-amber-600 bg-amber-50' },
];

export default function ProductsPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Products</h1>
        <p className="mt-4 text-lg text-zinc-600">
          Consumer tools for instant results, developer APIs for integration. One platform, two ways to use it.
        </p>

        {/* Consumer Tools */}
        <div className="mt-16">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-red-500" />
            <h2 className="text-xl font-bold text-zinc-900">Consumer Tools</h2>
            <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-600">No account needed</span>
          </div>
          <p className="mt-2 text-sm text-zinc-600">Use these directly in your browser. No sign-up, no API key, no code.</p>

          <div className="mt-6 grid gap-6 md:grid-cols-1">
            {consumerTools.map((p) => (
              <Link key={p.href} href={p.href}
                className="group rounded-xl border-2 border-red-200 bg-gradient-to-r from-red-50/50 to-white p-6 transition-shadow hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className={`inline-flex shrink-0 rounded-xl p-3 ${p.color}`}>
                    <p.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-zinc-900">{p.title}</h3>
                      {p.badge && (
                        <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600">{p.badge}</span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-zinc-600">{p.desc}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-red-600 group-hover:underline">
                      {p.cta ?? 'Learn more'} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Developer APIs */}
        <div className="mt-20">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-zinc-600" />
            <h2 className="text-xl font-bold text-zinc-900">Developer APIs</h2>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600">API key required</span>
          </div>
          <p className="mt-2 text-sm text-zinc-600">Integrate into your application with REST APIs. Authentication, rate limiting, and usage tracking included.</p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {developerApis.map((p) => (
              <Link key={p.href} href={p.href}
                className="group rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md">
                <div className={`inline-flex rounded-xl p-3 ${p.color}`}>
                  <p.icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-zinc-900">{p.title}</h2>
                <p className="mt-2 text-sm text-zinc-600">{p.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-zinc-900 group-hover:underline">
                  View API reference <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
