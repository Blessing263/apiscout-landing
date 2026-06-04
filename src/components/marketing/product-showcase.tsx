import Link from 'next/link';
import { Film, Shield, Image, Search } from 'lucide-react';

const products = [
  {
    icon: Film,
    title: 'YouTube Transcript',
    description:
      'Extract transcripts from any YouTube video instantly. Get raw text or AI-organized notes with key topics, quotes, and action items. No sign-up needed to start.',
    href: '/tools/youtube-transcript',
    color: 'text-red-600 bg-red-50',
    code: `# No API key needed — paste a link and go
curl -X POST https://api.apiscout.net/v1/youtube/transcript/public \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}'`,
  },
  {
    icon: Shield,
    title: 'Signup Risk',
    description:
      'Score every signup for fraud risk. Detect disposable emails, role accounts, datacenter IPs, and invalid MX records — all in a single API call.',
    href: '/products/signup-risk',
    color: 'text-blue-600 bg-blue-50',
    code: `curl -X POST https://api.apiscout.net/v1/signup-risk/check \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"email": "user@example.com", "ip": "1.2.3.4"}'`,
  },
  {
    icon: Image,
    title: 'Page Rendering',
    description:
      'Capture pixel-perfect screenshots and PDFs of any URL. Full-page, custom viewports, network idle waiting — powered by headless Chrome.',
    href: '/products/rendering',
    color: 'text-emerald-600 bg-emerald-50',
    code: `curl -X POST https://api.apiscout.net/v1/render/screenshot \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://example.com", "full_page": true}'`,
  },
  {
    icon: Search,
    title: 'Site Audit',
    description:
      'Audit any website for SEO, performance, and technology stack. Extract metadata, detect frameworks, parse structured data, and discover sitemaps.',
    href: '/products/site-audit',
    color: 'text-amber-600 bg-amber-50',
    code: `curl -X POST https://api.apiscout.net/v1/site-audit/check \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://example.com"}'`,
  },
];

export function ProductShowcase() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          Five products, one platform
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-600">
          From YouTube transcripts to fraud detection — everything you need, accessible to everyone.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.title}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className={`inline-flex rounded-xl p-3 ${product.color}`}>
                <product.icon className="h-6 w-6" />
              </div>

              <h3 className="mt-4 text-xl font-semibold text-zinc-900">
                {product.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {product.description}
              </p>

              <pre className="mt-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs text-zinc-300">
                {product.code}
              </pre>

              <Link
                href={product.href}
                className="mt-4 inline-flex text-sm font-medium text-zinc-900 hover:underline"
              >
                {product.title === 'YouTube Transcript' ? 'Try it free' : 'Learn more'} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
