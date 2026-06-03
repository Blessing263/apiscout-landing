import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: "URL to Markdown — Free Web Page to Markdown Converter",
  description: "Convert any URL to clean Markdown instantly. Handles JavaScript-rendered pages with headless Chromium. Free API with 25 tokens/month. No credit card required.",
  alternates: { canonical: `https://apiscout.net/url-to-markdown` },
};

export default function UrlToMarkdownPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex rounded-xl bg-violet-50 p-3 text-violet-600">
          <FileText className="h-6 w-6" />
        </div>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
          URL to Markdown
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
          Convert any web page into clean, semantic Markdown. Perfect for AI agents, RAG pipelines, content repurposing, and research workflows.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/signup" className="rounded-xl bg-zinc-900 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-zinc-800">
            Get API access — 25 free tokens/month
          </Link>
          <Link href="/products/content-extraction" className="rounded-xl border border-zinc-300 px-8 py-3.5 text-base font-semibold text-zinc-700 transition-colors hover:border-zinc-400">
            Full product details <ArrowRight className="ml-1.5 inline h-4 w-4" />
          </Link>
        </div>
        <div className="mt-16 grid gap-8 text-left md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-6">
            <h3 className="font-semibold text-zinc-900">What it does</h3>
            <p className="mt-2 text-sm text-zinc-600">
              Our API renders any URL in headless Chromium — including JavaScript-heavy SPAs — and converts
              the page content to clean Markdown. You get structured, parseable text ready for AI pipelines,
              content management, or archiving.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-6">
            <h3 className="font-semibold text-zinc-900">Why it&apos;s different</h3>
            <p className="mt-2 text-sm text-zinc-600">
              Most &quot;URL to Markdown&quot; tools only fetch raw HTML and miss JavaScript-rendered content.
              We use a real browser, so SPAs, dynamic content, and client-side rendering all work. Plus optional
              AI organization with DeepSeek.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
