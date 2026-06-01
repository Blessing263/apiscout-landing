
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Introducing APIScout: One Platform for Signup Risk, Rendering, and Site Audits",
  description: "Launch announcement: APIScout brings YouTube transcript extraction, signup risk scoring, website rendering, and site auditing into a single API platform.",
  alternates: { canonical: `https://apiscout.net/blog/introducing-three-api` },
};
export default function BlogPostPage() {
  return (
    <div className="prose mx-auto max-w-3xl px-6 py-24">
      <h1>Introducing APIScout: One Platform for Signup Risk, Rendering, and Site Audits</h1>
      <p className="text-sm text-zinc-400">May 20, 2026 · Product · Launch</p>
      <p>We built APIScout because every SaaS needs these capabilities, and no one was offering them under one roof with a single API key.</p>
      <h2>Why we built it</h2>
      <p>Every signup form needs fraud protection. Every SaaS dashboard needs screenshots. Every competitor analysis needs site audits. These are infrastructure problems every developer faces, and they should be solved once — by us.</p>
      <h2>What is included</h2>
      <ul>
        <li><strong>Signup Risk:</strong> disposable email detection, role account detection, MX validation, IP intelligence, and a weighted scoring model from 0-100.</li>
        <li><strong>Page Rendering:</strong> pixel-perfect screenshots and PDF generation from any URL, powered by headless Chrome.</li>
        <li><strong>Site Audit:</strong> technology stack detection, SEO metadata extraction, robots.txt and sitemap discovery, and JSON-LD structured data parsing.</li>
      </ul>
      <h2>Get started</h2>
      <p>Sign up at the dashboard, create an API key, and make your first request in under 5 minutes. The free plan includes 100 signup risk checks, 25 renders, and 25 site audits per month.</p>
    </div>
  );
}
