'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, Loader2, ArrowRight, Zap, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export default function EmailRiskChecker() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ risk_score: number; risk_level: string; recommendation: string; reasons: string[] } | null>(null);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method: 'POST', path: '/v1/signup-risk/check/public', body: { email }, apiKey: '' }),
      });
      const data = await res.json();
      if (res.ok) setResult(data);
      else if (res.status === 429) setError('Free limit reached — 5 per day. Create a free account for more.');
      else setError('Could not assess this email.');
    } catch { setError('Something went wrong.'); }
    finally { setLoading(false); }
  }

  const RiskIcon = result?.risk_level === 'high' ? XCircle : result?.risk_level === 'medium' ? AlertTriangle : CheckCircle;
  const riskColor = result?.risk_level === 'high' ? 'text-red-600 bg-red-50' : result?.risk_level === 'medium' ? 'text-amber-600 bg-amber-50' : 'text-emerald-600 bg-emerald-50';

  return (
    <div className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Email Risk Checker</h1>
      <p className="mt-3 text-center text-zinc-600">Check an email for disposable domains, role accounts, and more. No sign-up needed.</p>
      <p className="mt-2 text-center text-sm text-zinc-400"><Zap className="inline h-3.5 w-3.5" /> 5 free per day.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex gap-3">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@example.com" required
          className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:border-zinc-900 focus:outline-none" />
        <button type="submit" disabled={loading}
          className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Check'}
        </button>
      </form>

      {error && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}
        {error.includes('limit') && <Link href="/signup?next=/tools/email-risk-check" className="ml-2 font-semibold underline">Create free account <ArrowRight className="inline h-3 w-3" /></Link>}
      </div>}

      {result && (
        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className={`rounded-full p-2 ${riskColor}`}><RiskIcon className="h-5 w-5" /></div>
            <div>
              <span className="text-lg font-bold text-zinc-900">Risk score: {result.risk_score}/100</span>
              <span className="ml-2 text-sm capitalize text-zinc-500">({result.risk_level} risk)</span>
            </div>
          </div>
          <ul className="mt-4 space-y-1">
            {result.reasons.map((r) => <li key={r} className="flex items-start gap-2 text-sm text-zinc-600">· {r}</li>)}
          </ul>
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-zinc-200 p-8 text-center">
        <h2 className="text-xl font-bold text-zinc-900">Need the full API?</h2>
        <p className="mt-2 text-zinc-600">IP intelligence, MX validation, and all signals — 1 token per check.</p>
        <Link href="/signup?next=/tools/email-risk-check" className="mt-4 inline-block rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800">Get API Access</Link>
      </div>
    </div>
  );
}
