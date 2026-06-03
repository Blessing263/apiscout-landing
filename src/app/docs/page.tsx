import Link from 'next/link';
import { ArrowRight, Film, Shield, Image as ImageIcon, Search } from 'lucide-react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Documentation — API Reference for YouTube Transcript, Signup Risk, Rendering & Site Audit",
  description: "Complete API documentation for the APIScout platform. Endpoint references, request and response schemas, and code examples for every product.",
  alternates: { canonical: `https://apiscout.net/docs` },
};

export default function DocsIndexPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Documentation</h1>
      <p className="mt-3 text-lg text-zinc-600">
        Everything you need to integrate the APIScout platform into your application.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Link href="/docs/getting-started/quickstart"
          className="group rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md">
          <h2 className="flex items-center gap-2 font-semibold text-zinc-900">
            Getting Started <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </h2>
          <p className="mt-2 text-sm text-zinc-600">Sign up, get your API key, and make your first request in under 5 minutes.</p>
        </Link>

        <Link href="/docs/youtube-transcript"
          className="group rounded-xl border border-red-100 bg-white p-6 transition-shadow hover:shadow-md">
          <div className="inline-flex rounded-lg bg-red-50 p-2 text-red-600"><Film className="h-5 w-5" /></div>
          <h2 className="mt-3 font-semibold text-zinc-900">YouTube Transcript API</h2>
          <p className="mt-2 text-sm text-zinc-600">Extract and organize transcripts from any YouTube video, with or without authentication.</p>
        </Link>

        <Link href="/docs/signup-risk"
          className="group rounded-xl border border-blue-100 bg-white p-6 transition-shadow hover:shadow-md">
          <div className="inline-flex rounded-lg bg-blue-50 p-2 text-blue-600"><Shield className="h-5 w-5" /></div>
          <h2 className="mt-3 font-semibold text-zinc-900">Signup Risk API</h2>
          <p className="mt-2 text-sm text-zinc-600">Score signups for fraud risk with email validation and IP intelligence.</p>
        </Link>

        <Link href="/docs/rendering"
          className="group rounded-xl border border-emerald-100 bg-white p-6 transition-shadow hover:shadow-md">
          <div className="inline-flex rounded-lg bg-emerald-50 p-2 text-emerald-600"><ImageIcon className="h-5 w-5" /></div>
          <h2 className="mt-3 font-semibold text-zinc-900">Rendering API</h2>
          <p className="mt-2 text-sm text-zinc-600">Capture screenshots and generate PDFs with headless Chrome.</p>
        </Link>

        <Link href="/docs/site-audit"
          className="group rounded-xl border border-amber-100 bg-white p-6 transition-shadow hover:shadow-md">
          <div className="inline-flex rounded-lg bg-amber-50 p-2 text-amber-600"><Search className="h-5 w-5" /></div>
          <h2 className="mt-3 font-semibold text-zinc-900">Site Audit API</h2>
          <p className="mt-2 text-sm text-zinc-600">Audit websites for technology stack, SEO, and structured data.</p>
        </Link>
      </div>
    </div>
  );
}
