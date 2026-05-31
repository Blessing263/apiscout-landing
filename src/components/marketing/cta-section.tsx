import Link from 'next/link';

export function CtaSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          Ready to get started?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-600">
          Try the YouTube transcript tool for free — no account needed. Create an account for
          25 free transcripts per month, plus signup risk, rendering, and site audit APIs.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/tools/youtube-transcript"
            className="rounded-xl bg-red-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-red-700"
          >
            Try Transcript Tool
          </Link>
          <Link
            href="/signup"
            className="rounded-xl bg-zinc-900 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-zinc-800"
          >
            Create Free Account
          </Link>
        </div>
      </div>
    </section>
  );
}
