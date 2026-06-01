import Link from 'next/link';
import { Terminal, Key, BookOpen, Code, Shield, Image, Search, Film, ArrowRight, Zap, BarChart3, CreditCard } from 'lucide-react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "For Developers — API Docs, SDKs & Quickstart",
  description: "Everything developers need: REST API reference, rate limits, error codes, authentication guide, code examples in multiple languages, and an interactive playground.",
  alternates: { canonical: `https://apiscout.net/for-developers` },
};

const apis = [
  { icon: Film, title: 'YouTube Transcript', desc: 'Extract and organize transcripts from any YouTube video.', href: '/docs/youtube-transcript', color: 'text-red-600 bg-red-50' },
  { icon: Shield, title: 'Signup Risk', desc: 'Score every signup for fraud risk with email and IP intelligence.', href: '/docs/signup-risk', color: 'text-blue-600 bg-blue-50' },
  { icon: Image, title: 'Rendering', desc: 'Screenshots and PDFs from any URL with headless Chrome.', href: '/docs/rendering', color: 'text-emerald-600 bg-emerald-50' },
  { icon: Search, title: 'Site Audit', desc: 'Technology stack, SEO, structured data, sitemaps.', href: '/docs/site-audit', color: 'text-amber-600 bg-amber-50' },
];

const steps = [
  { step: 1, icon: Key, title: 'Create an account', desc: 'Sign up with Google or email. You get a free organization with 25 transcripts, 100 signup risk checks, 25 renders, and 25 site audits per month.' },
  { step: 2, icon: Terminal, title: 'Get your API key', desc: 'Create a live or test API key from the dashboard. Use it as a Bearer token in the Authorization header.' },
  { step: 3, icon: Code, title: 'Make your first request', desc: 'Send a POST request to any product endpoint. The API returns JSON with the data you need.' },
  { step: 4, icon: BarChart3, title: 'Track usage & scale', desc: 'Monitor usage from the dashboard. Upgrade to Starter, Pro, or Scale when you need more quota.' },
];

export default function ForDevelopersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex rounded-xl bg-zinc-100 p-3 text-zinc-700">
            <Terminal className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            Build with APIScout
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
            Four APIs, one platform, zero friction. Get started in under 5 minutes with the free tier.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/docs/getting-started/quickstart"
              className="rounded-xl bg-zinc-900 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              Quickstart Guide
            </Link>
            <Link
              href="/playground"
              className="rounded-xl border border-zinc-300 px-8 py-3.5 text-base font-semibold text-zinc-700 transition-colors hover:border-zinc-400"
            >
              Try the Playground
            </Link>
          </div>
        </div>
      </section>

      {/* Getting Started Steps */}
      <section className="bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold text-zinc-900">Getting started</h2>
          <p className="mt-4 text-center text-lg text-zinc-600">Four steps from zero to your first API call.</p>

          <div className="mt-12 space-y-6">
            {steps.map((s) => (
              <div key={s.step} className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-white">
                  {s.step}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <s.icon className="h-4 w-4 text-zinc-500" />
                    <h3 className="font-semibold text-zinc-900">{s.title}</h3>
                  </div>
                  <p className="mt-1 text-sm text-zinc-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Cards */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold text-zinc-900">Available APIs</h2>
          <p className="mt-4 text-center text-lg text-zinc-600">Everything you need, all under one API key.</p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {apis.map((api) => (
              <Link key={api.title} href={api.href}
                className="group rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md">
                <div className={`inline-flex rounded-xl p-3 ${api.color}`}>
                  <api.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900">{api.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{api.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-zinc-900 group-hover:underline">
                  View docs <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-zinc-900">Ready to build?</h2>
          <p className="mt-4 text-lg text-zinc-600">
            Start with the free tier — 25 YouTube transcripts, 100 signup risk checks, 25 renders, and 25 site audits per month.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/signup"
              className="rounded-xl bg-zinc-900 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              Create Free Account
            </Link>
            <Link
              href="/pricing"
              className="rounded-xl border border-zinc-300 px-8 py-3.5 text-base font-semibold text-zinc-700 transition-colors hover:border-zinc-400"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
