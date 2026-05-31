import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-50 via-white to-white" />

      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-medium text-red-700">
          New: YouTube Transcript Tool — no sign-up required
        </div>

        <h1 className="text-balance text-5xl font-bold tracking-tight text-zinc-900 md:text-6xl lg:text-7xl">
          YouTube Transcripts,{' '}
          <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
            Instantly
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-zinc-600 md:text-xl">
          Paste a YouTube link and get the full transcript in seconds. Plus signup risk detection,
          screenshot rendering, and site audits — all from one platform.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/tools/youtube-transcript"
            className="rounded-xl bg-red-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-red-700 hover:shadow-md"
          >
            Try the Transcript Tool
          </Link>
          <Link
            href="/products"
            className="rounded-xl border border-zinc-300 bg-white px-8 py-3.5 text-base font-semibold text-zinc-700 transition-all hover:border-zinc-400 hover:text-zinc-900"
          >
            Explore All Products
          </Link>
        </div>

        <p className="mt-4 text-sm text-zinc-400">No credit card required. 5 free transcripts per day.</p>
      </div>
    </section>
  );
}
