import Link from 'next/link';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Blog — APIScout Updates & Guides",
  description: "Product updates, API guides, and technical articles from the APIScout team.",
  alternates: { canonical: `https://apiscout.net/blog` },
};

const posts = [
  {
    slug: 'introducing-three-api',
    title: 'Introducing APIScout: One Platform for Signup Risk, Rendering, and Site Audits',
    excerpt: 'We built APIScout because every SaaS needs these three capabilities, and no one was offering them under one roof.',
    date: '2026-05-20',
    tags: ['Product', 'Launch'],
  },
  {
    slug: 'signup-risk-best-practices',
    title: 'Signup Risk Best Practices: Beyond the Email Check',
    excerpt: 'How to layer email validation, IP intelligence, and behavioral signals for effective fraud prevention.',
    date: '2026-05-10',
    tags: ['Signup Risk', 'Best Practices'],
  },
];

export default function BlogIndexPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Blog</h1>
        <p className="mt-4 text-lg text-zinc-600">
          Technical articles, product updates, and best practices for API development.
        </p>

        <div className="mt-12 space-y-12">
          {posts.map((post) => (
            <article key={post.slug} className="border-b border-zinc-200 pb-12 last:border-0">
              <div className="flex gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                    {tag}
                  </span>
                ))}
              </div>
              <Link href={`/blog/${post.slug}`} className="mt-2 block">
                <h2 className="text-2xl font-semibold text-zinc-900 hover:text-zinc-600">{post.title}</h2>
              </Link>
              <p className="mt-3 text-zinc-600">{post.excerpt}</p>
              <time className="mt-4 block text-sm text-zinc-400">
                {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
