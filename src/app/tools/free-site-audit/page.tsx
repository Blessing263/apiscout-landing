'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Loader2, ArrowRight, Zap, Gauge, Eye, BarChart3, ShieldAlert, BadgeCheck, FileDown, ShoppingCart } from 'lucide-react';

interface PreviewReport {
  scores: { performance: number | null; accessibility: number | null; seo: number | null; security: number | null; bestPractices: number | null };
  topAudits: Array<{ title: string; score: number | null; displayValue?: string }>;
  topTechnologies: string[];
  seoTitle: string | null;
  seoDescription: string | null;
  seoIssues: Array<{ code: string; severity: string; message: string }>;
  fullReportAvailable: boolean;
  fullReportTokenCost: number;
}

const PROGRESS_STAGES = [
  { key: 'fetching', label: 'Loading page…' },
  { key: 'screenshot', label: 'Capturing screenshots…' },
  { key: 'performance', label: 'Measuring performance…' },
  { key: 'technology', label: 'Detecting technologies…' },
  { key: 'seo', label: 'Analyzing SEO…' },
  { key: 'done', label: 'Report ready' },
];

function scoreColor(s: number | null): string {
  if (s === null) return 'bg-zinc-100 text-zinc-400';
  if (s >= 90) return 'bg-emerald-100 text-emerald-700';
  if (s >= 50) return 'bg-amber-100 text-amber-700';
  return 'bg-red-100 text-red-700';
}

export default function FreeSiteAuditTool() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progressStage, setProgressStage] = useState(0);
  const [result, setResult] = useState<PreviewReport | null>(null);
  const [error, setError] = useState('');
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [buying, setBuying] = useState(false);
  const [fullReport, setFullReport] = useState<{ screenshotDesktop: string; screenshotMobile: string; reportHtml: string } | null>(null);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => setSignedIn(d?.authenticated === true))
      .catch(() => setSignedIn(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null); setFullReport(null);
    setProgressStage(0);

    // Advance the progress animation while we enqueue + poll the worker.
    const progressInterval = setInterval(() => {
      setProgressStage((s) => Math.min(s + 1, PROGRESS_STAGES.length - 2));
    }, 1500);

    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method: 'POST', path: '/v1/site-audit/report/preview', body: { url }, apiKey: '' }),
      });
      const data = await res.json();
      if (res.status === 429) { setError('Free limit reached — 5 per day.'); return; }
      if (!res.ok || !data?.job_id) { setError(data?.error?.message ?? 'Could not audit this site.'); return; }
      const report = await pollReportJob(data.job_id as string);
      setProgressStage(PROGRESS_STAGES.length - 1);
      setResult(report as unknown as PreviewReport);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      clearInterval(progressInterval);
      setLoading(false);
    }
  }

  // Poll a queued report/preview job until it finishes. The expensive Lighthouse
  // run happens in the worker, so this can take a number of seconds.
  async function pollReportJob(jobId: string): Promise<Record<string, unknown>> {
    const deadline = Date.now() + 90000;
    while (Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method: 'GET', path: `/v1/site-audit/reports/${jobId}`, apiKey: '' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message ?? 'Could not fetch report status.');
      if (data?.status === 'done') return data as Record<string, unknown>;
      if (data?.status === 'failed') throw new Error(data?.error?.message ?? 'The audit could not be completed.');
    }
    throw new Error('The audit timed out. Please try again.');
  }

  async function handleBuyReport() {
    if (!result) return;
    setBuying(true); setError('');
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method: 'POST', path: '/v1/site-audit/report', body: { url }, apiKey: '' }),
      });
      const data = await res.json();
      if (res.status === 429) { setError(data?.error?.message ?? 'Insufficient tokens. Top up or upgrade.'); return; }
      if (!res.ok || !data?.job_id) { setError(data?.error?.message ?? 'Purchase failed.'); return; }
      const report = await pollReportJob(data.job_id as string);
      setFullReport({ screenshotDesktop: '', screenshotMobile: '', reportHtml: (report.reportHtml as string) || '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Purchase failed.');
    } finally {
      setBuying(false);
    }
  }

  function handleDownload() {
    if (!fullReport?.reportHtml) {
      setError('Report data is not available. Please try purchasing again.');
      return;
    }
    const blob = new Blob([fullReport.reportHtml], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = `site-audit-${new Date().toISOString().slice(0,10)}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Free Site Auditor</h1>
      <p className="mt-3 text-center text-zinc-600">Get performance, SEO, and technology insights. No sign-up needed.</p>
      <p className="mt-2 text-center text-sm text-zinc-400"><Zap className="inline h-3.5 w-3.5" /> 5 free per day. Full report: 10 tokens.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex gap-3">
        <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="example.com" required
          className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:border-zinc-900 focus:outline-none" />
        <button type="submit" disabled={loading}
          className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Audit'}
        </button>
      </form>

      {/* Progress feedback */}
      {loading && (
        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-5">
          <div className="space-y-2">
            {PROGRESS_STAGES.map((stage, i) => (
              <div key={stage.key} className={`flex items-center gap-3 text-sm transition-opacity ${i > progressStage ? 'opacity-30' : ''}`}>
                {i < progressStage ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-600">✓</span>
                ) : i === progressStage ? (
                  <Loader2 className="h-4 w-4 animate-spin text-zinc-400" />
                ) : (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-100 text-xs text-zinc-300">○</span>
                )}
                <span className={i === progressStage ? 'font-medium text-zinc-700' : 'text-zinc-400'}>{stage.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}
        {error.includes('limit') && !signedIn && <Link href="/signup?next=/tools/free-site-audit" className="ml-2 font-semibold underline">Create free account <ArrowRight className="inline h-3 w-3" /></Link>}
      </div>}

      {result && (
        <div className="mt-8 space-y-6">
          {/* Score cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              { icon: Gauge, label: 'Performance', score: result.scores.performance },
              { icon: Eye, label: 'Accessibility', score: result.scores.accessibility },
              { icon: BarChart3, label: 'SEO', score: result.scores.seo },
              { icon: BadgeCheck, label: 'Best Practices', score: result.scores.bestPractices },
              { icon: ShieldAlert, label: 'Security', score: result.scores.security },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-zinc-200 bg-white p-4 text-center">
                <s.icon className="mx-auto h-5 w-5 text-zinc-400" />
                <p className="mt-2 text-xs font-medium text-zinc-500">{s.label}</p>
                <p className={`mt-1 inline-flex items-center rounded-full px-2.5 py-0.5 text-lg font-bold ${scoreColor(s.score)}`}>
                  {s.score != null ? `${s.score}` : '—'}
                </p>
              </div>
            ))}
          </div>

          {result.seoTitle && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase">Title</h3>
              <p className="mt-1 text-sm text-zinc-700">{result.seoTitle}</p>
            </div>
          )}
          {result.seoDescription && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase">Description</h3>
              <p className="mt-1 text-sm text-zinc-700">{result.seoDescription}</p>
            </div>
          )}

          {result.topTechnologies.length > 0 && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase">Technologies detected</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.topTechnologies.map((t) => <span key={t} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700">{t}</span>)}
              </div>
            </div>
          )}

          {result.seoIssues.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <h3 className="text-xs font-semibold text-amber-700 uppercase">SEO Issues found ({result.seoIssues.length})</h3>
              <ul className="mt-2 space-y-1">
                {result.seoIssues.map((i) => <li key={i.code} className="text-sm text-amber-800">· {i.message}</li>)}
              </ul>
            </div>
          )}

          {/* Purchase / Download section */}
          {fullReport ? (
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
              <h2 className="text-xl font-bold text-emerald-800">Report purchased</h2>
              <p className="mt-2 text-sm text-emerald-700">10 tokens deducted. Download your report below.</p>
              <button onClick={handleDownload}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">
                <FileDown className="h-4 w-4" /> Download Report (.html)
              </button>
            </div>
          ) : signedIn ? (
            <div className="rounded-2xl border-2 border-zinc-900 bg-zinc-900 p-6 text-center text-white">
              <h2 className="text-xl font-bold">Unlock the full report</h2>
              <p className="mt-2 text-sm text-zinc-300">
                Get detailed audits, Core Web Vitals, 2 screenshots, and 50+ technology signals.
              </p>
              <p className="mt-1 text-xs text-zinc-400">10 tokens will be deducted from your wallet.</p>
              <button onClick={handleBuyReport} disabled={buying}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 disabled:opacity-50">
                {buying ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingCart className="h-4 w-4" />}
                {buying ? 'Purchasing…' : 'Buy Full Report · 10 tokens'}
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-zinc-900 bg-zinc-900 p-6 text-center text-white">
              <h2 className="text-xl font-bold">Unlock the full report</h2>
              <p className="mt-2 text-sm text-zinc-300">
                Get detailed audits, Core Web Vitals, desktop + mobile screenshots, and 50+ technology signals.
              </p>
              <p className="mt-1 text-xs text-zinc-400">10 tokens per report — sign up for 25 free tokens/month.</p>
              <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
                <Link href="/signup?next=/tools/free-site-audit"
                  className="rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100">
                  Create Free Account
                </Link>
                <Link href="/pricing"
                  className="rounded-xl border border-zinc-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-zinc-500">
                  View Pricing
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
