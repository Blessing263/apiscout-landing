'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, Loader2, ArrowRight, Zap, AlertTriangle, CheckCircle, XCircle, Mail, Server, Globe, AtSign } from 'lucide-react';

interface DomainReport {
  risk_score: number;
  risk_level: string;
  recommendation: string;
  reasons: string[];
  signals: {
    disposable: boolean;
    free_provider: boolean;
    role_account: boolean;
    mx: { valid: boolean; servers: string[]; ptr_valid: number };
    domain: string;
  };
}

export default function EmailRiskChecker() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DomainReport | null>(null);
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
  const riskColor = result?.risk_level === 'high' ? 'border-red-200 bg-red-50' : result?.risk_level === 'medium' ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-emerald-50';
  const riskPill = result?.risk_level === 'high' ? 'bg-red-100 text-red-700' : result?.risk_level === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700';

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold text-zinc-900">Email Risk Checker</h1>
      <p className="mt-3 text-center text-zinc-600">Check an email for disposable domains, role accounts, and MX validation. No sign-up needed.</p>
      <p className="mt-2 text-center text-sm text-zinc-400"><Zap className="inline h-3.5 w-3.5" /> 5 free per day.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex gap-3">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@example.com" required
          className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:border-zinc-900 focus:outline-none" />
        <button type="submit" disabled={loading}
          className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Check'}
        </button>
      </form>

      {error && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}
        {error.includes('limit') && <Link href="/signup?next=/tools/email-risk-check" className="ml-2 font-semibold underline">Create free account <ArrowRight className="inline h-3 w-3" /></Link>}
      </div>}

      {result && (
        <div className="mt-8 space-y-4">
          {/* Score card */}
          <div className={`rounded-xl border p-6 ${riskColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RiskIcon className="h-8 w-8" />
                <div>
                  <span className="text-2xl font-bold text-zinc-900">{result.risk_score}/100</span>
                  <span className="ml-2 text-sm capitalize text-zinc-500">· {result.risk_level} risk · {result.recommendation}</span>
                </div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${riskPill}`}>{result.risk_level}</span>
            </div>
            {result.reasons.length > 0 && (
              <ul className="mt-4 space-y-1 border-t pt-4">
                {result.reasons.map((r) => <li key={r} className="flex items-start gap-2 text-sm text-zinc-700"><span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-current" />{r}</li>)}
              </ul>
            )}
          </div>

          {/* Domain signals */}
          <div className="grid gap-3 sm:grid-cols-2">
            <SignalRow icon={AtSign} label="Disposable domain" value={result.signals.disposable ? 'Yes' : 'No'} bad={result.signals.disposable} />
            <SignalRow icon={Globe} label="Free provider" value={result.signals.free_provider ? 'Yes' : 'No'} bad={false} note="gmail, yahoo, outlook, etc." />
            <SignalRow icon={Shield} label="Role account" value={result.signals.role_account ? 'Yes' : 'No'} bad={result.signals.role_account} note="admin@, info@, support@, etc." />
            <SignalRow icon={Mail} label="MX records" value={result.signals.mx.valid ? `${result.signals.mx.servers.length} servers` : 'None'} bad={!result.signals.mx.valid} note={result.signals.mx.valid ? `PTR validated: ${result.signals.mx.ptr_valid}` : 'Cannot receive email'} />
          </div>

          {/* MX server details */}
          {result.signals.mx.servers.length > 0 && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <h4 className="text-xs font-semibold text-zinc-400 uppercase mb-2"><Server className="inline h-3 w-3 mr-1" />Mail Servers</h4>
              <div className="space-y-1">
                {result.signals.mx.servers.map((s) => (
                  <div key={s} className="flex items-center gap-2 rounded-lg bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-700">{s}</div>
                ))}
              </div>
              <p className="mt-2 text-xs text-zinc-400">
                {result.signals.mx.ptr_valid > 0
                  ? `${result.signals.mx.ptr_valid} of ${result.signals.mx.servers.length} have valid reverse DNS `
                  : 'No reverse DNS (PTR) records '}
                — legitimate mail servers typically have PTR records.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SignalRow({ icon: Icon, label, value, bad, note }: {
  icon: typeof AtSign; label: string; value: string; bad: boolean; note?: string;
}) {
  return (
    <div className={`rounded-xl border p-3 ${bad ? 'border-red-200 bg-red-50' : 'border-zinc-200 bg-white'}`}>
      <div className="flex items-center gap-2">
        <Icon className={`h-4 w-4 ${bad ? 'text-red-500' : 'text-zinc-400'}`} />
        <span className="text-xs font-medium text-zinc-500">{label}</span>
      </div>
      <div className={`mt-1 text-sm font-semibold ${bad ? 'text-red-700' : 'text-zinc-900'}`}>{value}</div>
      {note && <p className="mt-0.5 text-xs text-zinc-400">{note}</p>}
    </div>
  );
}
