'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { FileText, Loader2, ArrowRight, Zap, Sparkles } from 'lucide-react';

export default function WebpageToMarkdownTool() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ title: string; content: string; word_count: number } | null>(null);
  const [error, setError] = useState('');
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [organizing, setOrganizing] = useState(false);
  const [organized, setOrganized] = useState<string | null>(null);
  const [tab, setTab] = useState<'raw' | 'organized'>('raw');

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => setSignedIn(d?.authenticated === true))
      .catch(() => setSignedIn(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null); setOrganized(null); setTab('raw');
    try {
      const path = signedIn
        ? { method: 'POST', path: '/v1/content/extract', body: { url, extract_mode: 'article' }, apiKey: '' }
        : { method: 'POST', path: '/v1/content/extract/public', body: { url, extract_mode: 'article' }, apiKey: '' };
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(path),
      });
      const data = await res.json();
      if (res.ok) { setResult(data); }
      else if (res.status === 429) setError('Free limit reached — 5 per day. Create a free account for 25 tokens/month.');
      else setError(data?.error?.message ?? 'Could not extract this page.');
    } catch { setError('Something went wrong. Try again.'); }
    finally { setLoading(false); }
  }

  async function handleOrganize() {
    if (!result) return;
    setOrganizing(true);
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'POST', path: '/v1/content/extract', body: { url, extract_mode: 'article', organize: true }, apiKey: '',
        }),
      });
      const data = await res.json();
      if (res.ok && data.organized) { setOrganized(data.organized); setTab('organized'); }
      else setError('AI organization unavailable. Try signing in first.');
    } catch { setError('AI organization failed.'); }
    finally { setOrganizing(false); }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Webpage to Markdown</h1>
      <p className="mt-3 text-center text-zinc-600">Paste a URL and get clean Markdown — with optional AI organization.</p>
      <p className="mt-2 text-center text-sm text-zinc-400"><Zap className="inline h-3.5 w-3.5" /> 5 free per day. {signedIn && 'AI organize available.'}</p>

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
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-zinc-900">{result.title}</h2>
              <p className="mt-1 text-xs text-zinc-400">{result.word_count.toLocaleString()} words</p>
            </div>
            <div className="flex gap-2">
              {!organized && signedIn && (
                <button onClick={handleOrganize} disabled={organizing}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-50">
                  {organizing ? <Loader2 className="inline h-3 w-3 animate-spin mr-1" /> : <Sparkles className="inline h-3 w-3 mr-1" />}
                  {organizing ? 'Organizing…' : 'AI Organize'}
                </button>
              )}
              {!signedIn && signedIn !== null && (
                <Link href="/login?next=/tools/webpage-to-markdown" className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50">
                  <Sparkles className="inline h-3 w-3 mr-1" />Sign in for AI
                </Link>
              )}
            </div>
          </div>

          {organized && (
            <div className="mt-3 flex gap-2 border-b border-zinc-100 pb-3">
              <button onClick={() => setTab('raw')} className={`text-xs font-medium px-2 py-1 rounded ${tab === 'raw' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-400'}`}>Raw</button>
              <button onClick={() => setTab('organized')} className={`text-xs font-medium px-2 py-1 rounded ${tab === 'organized' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-400'}`}>AI Organized ✨</button>
            </div>
          )}

          <div className="mt-4 max-h-96 overflow-y-auto rounded-lg border border-zinc-200 bg-white p-5">
            <div className="prose prose-sm max-w-none prose-headings:text-zinc-900 prose-p:text-zinc-700 prose-a:text-zinc-900">
              <ReactMarkdown>{tab === 'organized' && organized ? organized : result.content}</ReactMarkdown>
            </div>
          </div>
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
