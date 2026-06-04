'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileText, Loader2, ArrowRight, Zap } from 'lucide-react';

export default function WebpageToMarkdownTool() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ title: string; content: string; word_count: number } | null>(null);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method: 'POST', path: '/v1/content/extract/public', body: { url, extract_mode: 'article' }, apiKey: '' }),
      });
      const data = await res.json();
      if (res.ok) { setResult(data); }
      else if (res.status === 429) setError('Free limit reached — 5 per day. Create a free account for 25 tokens/month.');
      else setError(data?.error?.message ?? 'Could not extract this page.');
    } catch { setError('Something went wrong. Try again.'); }
    finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Webpage to Markdown</h1>
      <p className="mt-3 text-center text-zinc-600">Paste a URL and get clean Markdown. No sign-up needed.</p>
      <p className="mt-2 text-center text-sm text-zinc-400"><Zap className="inline h-3.5 w-3.5" /> 5 free per day.</p>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="flex gap-3">
          <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/article" required
            className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:border-zinc-900 focus:outline-none" />
          <button type="submit" disabled={loading}
            className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Extract'}
          </button>
        </div>
      </form>

      {error && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}
        {error.includes('limit') && <div className="mt-2"><Link href="/signup?next=/tools/webpage-to-markdown" className="font-semibold text-red-800 underline">Create free account <ArrowRight className="inline h-3 w-3" /></Link></div>}
      </div>}

      {result && (
        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="font-bold text-zinc-900">{result.title}</h2>
          <p className="mt-1 text-xs text-zinc-400">{result.word_count.toLocaleString()} words</p>
          <pre className="mt-4 max-h-96 overflow-y-auto whitespace-pre-wrap rounded-lg bg-zinc-50 p-4 text-sm text-zinc-700">{result.content}</pre>
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8 text-center">
        <h2 className="text-xl font-bold text-zinc-900">Need more than 5 per day?</h2>
        <p className="mt-2 text-zinc-600">A free account gives you 25 tokens/month across all products, plus AI organization and full API access.</p>
        <Link href="/signup?next=/tools/webpage-to-markdown" className="mt-4 inline-block rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800">Create Free Account</Link>
      </div>
    </div>
  );
}
