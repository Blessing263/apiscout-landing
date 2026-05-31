'use client';

import { useState } from 'react';
import { Film, Copy, Check, Loader2, FileText, Sparkles } from 'lucide-react';

export default function YouTubeTranscriptPage() {
  const [url, setUrl] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ transcript: string; organized: string | null; title: string | null; video_id: string } | null>(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'raw' | 'organized'>('raw');
  const [copied, setCopied] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'POST',
          path: '/v1/youtube/transcript',
          body: { url, organize: true },
          apiKey,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error?.message ?? 'Failed to extract transcript.');
        setLoading(false);
        return;
      }

      setResult(data);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function copy(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(text.slice(0, 20));
    setTimeout(() => setCopied(''), 2000);
  }

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <div className="inline-flex rounded-xl bg-red-50 p-3 text-red-600">
            <Film className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900">YouTube Transcript API</h1>
          <p className="mt-4 text-lg text-zinc-600">
            Extract transcripts from any YouTube video. Get the raw text or AI-organized notes with key topics, quotes, and action items.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 space-y-4 rounded-xl border border-zinc-200 bg-white p-6">
          <div>
            <label className="block text-sm font-medium text-zinc-700">YouTube URL</label>
            <input
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              className="mt-1 w-full rounded-lg border border-zinc-300 px-4 py-3 font-mono text-sm focus:border-red-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700">API Key</label>
            <input
              type="password"
              required
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk_live_your_key..."
              className="mt-1 w-full rounded-lg border border-zinc-300 px-4 py-3 font-mono text-sm focus:border-red-500 focus:outline-none"
            />
          </div>
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}
          <button
            type="submit"
            disabled={loading || !url || !apiKey}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Film className="h-4 w-4" />}
            {loading ? 'Extracting transcript...' : 'Extract Transcript'}
          </button>
        </form>

        {result && (
          <div className="mt-8 rounded-xl border border-zinc-200 bg-white">
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-3">
              <div className="flex gap-1">
                <button
                  onClick={() => setTab('raw')}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    tab === 'raw' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'
                  }`}
                >
                  <FileText className="h-4 w-4" /> Raw Transcript
                </button>
                {result.organized && (
                  <button
                    onClick={() => setTab('organized')}
                    className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      tab === 'organized' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'
                    }`}
                  >
                    <Sparkles className="h-4 w-4" /> AI Organized
                  </button>
                )}
              </div>
              <button
                onClick={() => copy(tab === 'organized' && result.organized ? result.organized : result.transcript)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100"
              >
                {copied && (
                  (tab === 'organized' && result.organized ? result.organized.slice(0, 20) : result.transcript.slice(0, 20)) === copied
                ) ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                Copy
              </button>
            </div>
            <div className="max-h-[600px] overflow-y-auto p-6">
              <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-zinc-700">
                {tab === 'organized' && result.organized ? result.organized : result.transcript}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
