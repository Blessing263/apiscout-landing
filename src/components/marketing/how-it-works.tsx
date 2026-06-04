const steps = [
  { step: 1, title: 'Paste a YouTube link', description: 'Copy any YouTube URL, paste it into the tool, and click extract. No sign-up, no API key — just the transcript.' },
  { step: 2, title: 'Get your transcript', description: 'Receive the full transcript instantly. Switch to AI-organized view for key topics, quotes, and action items.' },
  { step: 3, title: 'Scale with the API', description: 'Need more? Create an account to get API access, higher limits, and all five products on one platform.' },
];

export function HowItWorks() {
  return (
    <section className="bg-zinc-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          How it works
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-600">
          From zero to transcript in seconds. No account required to start.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative rounded-2xl border border-zinc-200 bg-white p-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
                {s.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
