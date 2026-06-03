import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, Zap, Shield, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: "Content Extraction API — Scrape Any Web Page as Clean Markdown",
  description: "APIScout's content extraction API converts any URL into clean Markdown using headless Chromium. Handles JavaScript-rendered sites, AI organization available. Free tier: 25 tokens/month.",
  alternates: { canonical: `https://apiscout.net/content-extraction-api` },
};

const benefits = [
  { icon: Shield, title: 'JavaScript rendered', desc: 'Headless Chromium renders SPAs, React, Vue, and dynamic content that simple HTTP fetchers miss.' },
  { icon: FileText, title: 'Clean Markdown', desc: 'Semantic Markdown output with headings, links, code blocks, and images preserved. Ready for RAG, LLM pipelines, or CMS import.' },
  { icon: Zap, title: 'AI organization', desc: 'Optional DeepSeek AI transforms raw extracted content into structured notes with logical sections and clean formatting.' },
];

export default function ContentExtractionApiPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-center text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
          Content Extraction API
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-600">
          Convert any web page into clean, semantic Markdown with a single API call. JavaScript-rendered sites, article isolation, and optional AI organization — one token per page.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/signup" className="rounded-xl bg-zinc-900 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-zinc-800">
            Get started free — 25 tokens/month
          </Link>
          <Link href="/products/content-extraction" className="rounded-xl border border-zinc-300 px-8 py-3.5 text-base font-semibold text-zinc-700 transition-colors hover:border-zinc-400">
            Product details
            <ArrowRight className="ml-1.5 inline h-4 w-4" />
          </Link>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
              <div className="mx-auto inline-flex rounded-lg bg-zinc-50 p-2 text-zinc-700">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-semibold text-zinc-900">{b.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{b.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 rounded-2xl border border-zinc-200 bg-zinc-50 p-8">
          <h2 className="text-xl font-bold text-zinc-900">Quick example</h2>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/content/extract \\
  -H "Authorization: Bearer sk_live_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://example.com/article", "extract_mode": "article"}'`}
          </pre>
          <p className="mt-4 text-sm text-zinc-500">
            Returns clean Markdown, word count, reading time, page metadata, and optional AI-organized notes — all in one response.
          </p>
        </div>
      </div>
    </section>
  );
}
