'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Image as ImageIcon, Loader2, ArrowRight, Zap } from 'lucide-react';

export default function FreeScreenshotTool() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(''); setImage(null);
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method: 'POST', path: '/v1/render/screenshot/public', body: { url }, apiKey: '' }),
      });
      const data = await res.json();
      if (res.ok) setImage(data.image_base64);
      else if (res.status === 429) setError('Free limit reached — 5 per day. Create a free account for 25 tokens/month.');
      else setError('Could not render this page.');
    } catch { setError('Something went wrong.'); }
    finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Free Screenshot Tool</h1>
      <p className="mt-3 text-center text-zinc-600">Take a screenshot of any web page. No sign-up needed.</p>
      <p className="mt-2 text-center text-sm text-zinc-400"><Zap className="inline h-3.5 w-3.5" /> 5 free per day.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex gap-3">
        <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" required
          className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:border-zinc-900 focus:outline-none" />
        <button type="submit" disabled={loading}
          className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Capture'}
        </button>
      </form>

      {error && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}
        {error.includes('limit') && <Link href="/signup?next=/tools/free-screenshot" className="ml-2 font-semibold underline">Create free account <ArrowRight className="inline h-3 w-3" /></Link>}
      </div>}

      {image && <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4"><img src={image} alt="Screenshot" className="w-full rounded-lg border border-zinc-100" /></div>}

      <div className="mt-12 rounded-2xl border border-zinc-200 p-8 text-center">
        <h2 className="text-xl font-bold text-zinc-900">Need full-page, PDF, or custom viewports?</h2>
        <p className="mt-2 text-zinc-600">The API supports full-page screenshots, PDF generation, custom resolutions, and more — 1 token per render.</p>
        <Link href="/signup?next=/tools/free-screenshot" className="mt-4 inline-block rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800">Get API Access</Link>
      </div>
    </div>
  );
}
