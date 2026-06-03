import { FileText, Zap, Sparkles, Shield } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Content Extraction API — URL to Clean Markdown",
  description: "Convert any web page into clean, semantic Markdown with headless Chromium. Handles JavaScript-rendered sites. Optional AI organization. One token per page.",
  alternates: { canonical: `https://apiscout.net/products/content-extraction` },
};

const features = [
  { icon: FileText, title: 'URL to clean Markdown', description: 'Extract any web page as formatted Markdown — headings, links, code blocks, and images preserved in clean syntax.' },
  { icon: Shield, title: 'Handles JavaScript sites', description: 'Renders pages with headless Chromium, so SPAs, React apps, and dynamically-loaded content are captured correctly.' },
  { icon: Zap, title: 'Article mode', description: 'Smart article detection isolates the main content — skipping navigation, sidebars, ads, and footers — for clean extraction.' },
  { icon: Sparkles, title: 'AI organization', description: 'Optionally organize extracted content into structured notes with DeepSeek AI, just like the transcript tool.' },
];

export default function ContentExtractionPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-xl bg-violet-50 p-3 text-violet-600">
            <FileText className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900">Content Extraction API</h1>
          <p className="mt-4 text-lg text-zinc-600">
            Convert any web page into clean, semantic Markdown. JavaScript-rendered, article-only, or full-page — with optional AI organization.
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
