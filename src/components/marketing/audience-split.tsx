import Link from 'next/link';
import { Film, Terminal, ArrowRight, Zap, Code, Key } from 'lucide-react';

export function AudienceSplit() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          How do you want to use APIScout?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-600">
          Two paths, same platform. Choose what works for you.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Consumer Path */}
          <div className="group relative rounded-2xl border-2 border-red-200 bg-gradient-to-b from-red-50/50 to-white p-8 transition-shadow hover:shadow-lg">
            <div className="absolute -top-4 left-6 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
              No sign-up needed
            </div>
            <div className="inline-flex rounded-xl bg-red-100 p-3 text-red-600">
              <Film className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-zinc-900">Use our free tools</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              No account, no API key, no credit card. Try any of our tools right now — 5 free per day each.
            </p>

            <div className="mt-6 grid gap-2">
              {[
                { href: '/tools/youtube-transcript', label: 'YouTube Transcript Extractor', desc: 'Get transcript + AI notes from any video' },
                { href: '/tools/webpage-to-markdown', label: 'Webpage to Markdown', desc: 'Convert any URL to clean Markdown' },
                { href: '/tools/email-risk-check', label: 'Email Risk Checker', desc: 'Check for disposable & role accounts' },
                { href: '/tools/free-screenshot', label: 'Free Screenshot Tool', desc: 'Capture any page as PNG' },
                { href: '/tools/free-site-audit', label: 'Free Site Auditor', desc: 'See tech stack & SEO issues' },
              ].map((t) => (
                <Link key={t.href} href={t.href}
                  className="flex items-center justify-between rounded-lg bg-white px-4 py-3 text-sm transition-colors hover:bg-red-50">
                  <div><span className="font-medium text-zinc-800">{t.label}</span>
                    <span className="ml-2 text-xs text-zinc-400 hidden sm:inline">{t.desc}</span></div>
                  <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-red-500" />
                </Link>
              ))}
            </div>
          </div>

          {/* Developer Path */}
          <div className="group relative rounded-2xl border-2 border-zinc-200 bg-gradient-to-b from-zinc-50 to-white p-8 transition-shadow hover:shadow-lg">
            <div className="absolute -top-4 left-6 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-600">
              For developers
            </div>
            <div className="inline-flex rounded-xl bg-zinc-100 p-3 text-zinc-700">
              <Terminal className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-zinc-900">I need API access</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Integrate YouTube transcripts, content extraction, signup risk detection, screenshot rendering, and site audits
              directly into your application with a simple REST API.
            </p>

            <ul className="mt-6 space-y-2">
              {[
                'All five product APIs',
                'Authentication via API keys',
                'Plans from free to unlimited',
                'OpenAPI 3.0 spec & docs',
                'Usage dashboard & analytics',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-zinc-600">
                  <Code className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/for-developers"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                For Developers <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/playground"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-900"
              >
                API Playground <Key className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
