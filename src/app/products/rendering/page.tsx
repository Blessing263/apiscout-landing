import { Image as ImageIcon, Monitor, FileText, Clock, Maximize } from 'lucide-react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Rendering API — Screenshots & PDFs at Scale",
  description: "Capture pixel-perfect screenshots at up to 4K and generate print-ready PDFs from any URL. Custom viewports, network-idle waiting, self-hosted.",
  alternates: { canonical: `https://apiscout.net/products/rendering` },
};

const features = [
  { icon: Monitor, title: 'Pixel-perfect screenshots', description: 'Capture full-page or viewport screenshots at up to 4K resolution with custom device scale factors.' },
  { icon: FileText, title: 'PDF generation', description: 'Convert any URL to a print-ready PDF with configurable paper size, margins, and background printing.' },
  { icon: Clock, title: 'Network idle waiting', description: 'Wait for pages to fully load — DOM content loaded, full load, or network idle — before capturing.' },
  { icon: Maximize, title: 'Custom viewports', description: 'Set exact viewport dimensions (320px to 3840px) to capture mobile, tablet, or desktop layouts.' },
];

export default function RenderingPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <ImageIcon className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900">Rendering API</h1>
          <p className="mt-4 text-lg text-zinc-600">
            Capture pixel-perfect screenshots and generate PDFs from any URL. Built on headless Chrome with full control over viewport, format, and timing.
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
