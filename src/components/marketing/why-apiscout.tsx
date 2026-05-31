import { Check, X, Film, Shield, Image, Search, Zap, Lock, Sparkles, Users } from 'lucide-react';

interface ComparisonRow {
  feature: string;
  apiscout: boolean | string;
  downsub: boolean | string;
  apify: boolean | string;
  bibigpt: boolean | string;
}

const comparison: ComparisonRow[] = [
  { feature: 'No sign-up needed', apiscout: true, downsub: true, apify: false, bibigpt: true },
  { feature: 'API access', apiscout: true, downsub: false, apify: true, bibigpt: false },
  { feature: 'AI-organized transcripts', apiscout: true, downsub: false, apify: false, bibigpt: true },
  { feature: 'Export SRT/VTT/TXT', apiscout: true, downsub: true, apify: 'TXT only', bibigpt: true },
  { feature: 'Consumer + dev platform', apiscout: true, downsub: 'Consumer only', apify: 'Dev only', bibigpt: 'Consumer only' },
  { feature: 'Signup risk API', apiscout: true, downsub: false, apify: false, bibigpt: false },
  { feature: 'Screenshot rendering', apiscout: true, downsub: false, apify: false, bibigpt: false },
  { feature: 'Google sign-in', apiscout: true, downsub: false, apify: false, bibigpt: true },
  { feature: 'Free tier (monthly)', apiscout: '25 transcripts', downsub: 'Unlimited', apify: 'Pay per use', bibigpt: 'Limited' },
];

const highlights = [
  { icon: Zap, title: 'Start free, no signup', desc: 'Extract 5 transcripts per day without creating an account. No other API platform offers this.' },
  { icon: Sparkles, title: 'AI-organized notes', desc: 'Get key topics, notable quotes, and action items extracted from any transcript — not just raw text.' },
  { icon: Users, title: 'Consumer-to-Pro pipeline', desc: 'Start as a casual user and graduate to API access on the same platform. No migration needed.' },
  { icon: Lock, title: 'Privacy-first', desc: 'We do not store your transcripts on our servers. Transcripts are processed in memory and discarded after delivery.' },
];

function renderCell(value: boolean | string) {
  if (value === true) return <Check className="h-4 w-4 text-emerald-500" />;
  if (value === false) return <X className="h-4 w-4 text-zinc-300" />;
  return <span className="text-xs font-medium text-zinc-600">{value}</span>;
}

export function WhyApiScout() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          Why APIScout?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-600">
          The only platform that serves both casual users and developers — with AI-powered transcripts at its core.
        </p>

        {/* Highlight cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.title} className="rounded-xl border border-zinc-200 bg-white p-6">
              <div className="inline-flex rounded-lg bg-zinc-50 p-2 text-zinc-700">
                <h.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-semibold text-zinc-900">{h.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-20">
          <h3 className="text-center text-2xl font-bold text-zinc-900">How we compare</h3>
          <p className="mt-2 text-center text-sm text-zinc-500">Feature comparison against popular alternatives</p>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="py-3 text-left font-medium text-zinc-500">Feature</th>
                  <th className="py-3 text-center font-semibold text-zinc-900">
                    <span className="rounded-md bg-red-50 px-2 py-1 text-red-700">APIScout</span>
                  </th>
                  <th className="py-3 text-center font-medium text-zinc-500">DownSub</th>
                  <th className="py-3 text-center font-medium text-zinc-500">Apify</th>
                  <th className="py-3 text-center font-medium text-zinc-500">BibiGPT</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-b border-zinc-100">
                    <td className="py-3 text-zinc-700">{row.feature}</td>
                    <td className="py-3 text-center">{renderCell(row.apiscout)}</td>
                    <td className="py-3 text-center">{renderCell(row.downsub)}</td>
                    <td className="py-3 text-center">{renderCell(row.apify)}</td>
                    <td className="py-3 text-center">{renderCell(row.bibigpt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
