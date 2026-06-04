'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Loader2, ArrowRight, Zap, AlertTriangle } from 'lucide-react';

export default function FreeSiteAuditTool() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ title: string | null; description: string | null; technologies: string[]; issues: Array<{ code: string; severity: string; message: string }> } | null>(null);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method: 'POST', path: '/v1/site-audit/check/public', body: { url }, apiKey: '' }),
      });
      const data = await res.json();
      if (res.ok) setResult(data);
      else if (res.status === 429) setError('Free limit reached — 5 per day. Create a free account for 25 tokens/month.');
      else setError('Could not audit this site.');
    } catch { setError('Something went wrong.'); }
    finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Free Site Auditor</h1>
      <p className="mt-3 text-center text-zinc-600">Check any website&apos;s tech stack and SEO basics. No sign-up needed.</p>
      <p className="mt-2 text-center text-sm text-zinc-400"><Zap className="inline h-3.5 w-3.5" /> 5 free per day.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex gap-3">
        <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" required
          className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:border-zinc-900 focus:outline-none" />
        <button type="submit" disabled={loading}
          className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Audit'}
        </button>
      </form>

      {error && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}
        {error.includes('limit') && <Link href="/signup?next=/tools/free-site-audit" className="ml-2 font-semibold underline">Create free account <ArrowRight className="inline h-3 w-3" /></Link>}
      </div>}

      {result && (
        <div className="mt-6 space-y-4">
          {result.title && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase">Title</h3>
              <p className="mt-1 text-sm text-zinc-700">{result.title}</p>
            </div>
          )}
          {result.description && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase">Description</h3>
              <p className="mt-1 text-sm text-zinc-700">{result.description}</p>
            </div>
          )}
          {result.technologies.length > 0 && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase">Technologies</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.technologies.map((t) => <span key={t} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700">{t}</span>)}
              </div>
            </div>
          )}
          {result.issues.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <h3 className="text-xs font-semibold text-amber-700 uppercase"><AlertTriangle className="inline h-3 w-3 mr-1" />SEO Issues</h3>
              <ul className="mt-2 space-y-1">{result.issues.map((i) => <li key={i.code} className="text-sm text-amber-800">· {i.message}</li>)}</ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-zinc-200 p-8 text-center">
        <h2 className="text-xl font-bold text-zinc-900">Need robots.txt, JSON-LD, and full reports?</h2>
        <p className="mt-2 text-zinc-600">The API includes structured data, sitemap discovery, and SEO scoring — 1 token per audit.</p>
        <Link href="/signup?next=/tools/free-site-audit" className="mt-4 inline-block rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800">Get API Access</Link>
      </div>
    </div>
  );
}
