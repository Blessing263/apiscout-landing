# APIScout Blog — Formatting & Structure Skill

This skill governs how blog posts look and read on the APIScout marketing site. All blog pages live under `frontend/apps/landing/src/app/blog/` and use Next.js 16 static rendering with Tailwind v4 + the typography plugin.

## Quick reference

Every blog post starts from this shell:

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Post Title | APIScout",
  description: "SEO description under 160 chars.",
  alternates: { canonical: `https://apiscout.net/blog/slug-here` },
};

export default function BlogPostPage() {
  return (
    <div className="prose prose-zinc mx-auto max-w-3xl px-6 py-24 prose-h2:mt-12 prose-h2:mb-4 prose-p:leading-relaxed">
      <h1>Post Title</h1>
      <p className="text-sm text-zinc-400">Month Day, Year · Category · Read time</p>
      {/* body */}
    </div>
  );
}
```

## Content rules

### Headings
- **H1** — the post title. Always matches the metadata title. Never duplicated.
- **H2** — major sections. Use title case. Keep under 6 words. Every H2 should have at least 2 paragraphs beneath it.
- **No H3 in blog posts** — if you need H3, the section is too big; split into two H2s.

### Paragraphs
- **2–4 sentences per paragraph.** Shorter paragraphs are easier to scan.
- **No consecutive one-sentence paragraphs** — that's marketing copy, not a blog post.
- **No walls of text.** Split after every 2–4 sentences. A wall of text is a paragraph exceeding 6 lines.
- **Bold sparingly.** One bold phrase per paragraph max. Bold only the takeaway, never decoration.

### Lists
- **Use `<ul>` for feature lists, benefits, examples.** Keep each item to one sentence.
- **Use `<ol>` only for numbered steps or rankings.**
- **No nested lists** — flatten them or use separate sections.

### Links
- **Use `<Link>` from `next/link`** for internal links (signup, pricing, playground, docs).
- **Use `<a>` with `target="_blank"`** for external links.
- **End every post with internal CTAs** — at minimum, link to signup and pricing.

## Tone

- **Conversational but precise.** Write like you're explaining to a developer colleague over coffee.
- **No buzzwords.** Delete: "revolutionary", "game-changing", "unprecedented", "cutting-edge".
- **Quantify everything.** Not "thousands of domains" — "5,700+ known disposable domains".
- **Acknowledge trade-offs.** Not "best in class" — "we undercut the three mainstream alternatives by combining them into one platform."

## Visual rhythm

Between every two paragraphs in a section, there should be a visual gap (handled by the prose plugin). If a section is running long, break it with:

```tsx
<h2>Next section</h2>
```

Never use `<br />` for spacing. Never use empty `<p></p>`. The `prose` plugin handles all spacing.

## Blog post checklist

Before publishing:

- [ ] Title matches metadata title exactly
- [ ] SEO description is 120–160 chars
- [ ] Canonical URL is absolute (`https://apiscout.net/blog/slug`)
- [ ] At least 3 H2 sections
- [ ] Every H2 has at least 2 paragraphs
- [ ] No paragraph exceeds 6 lines
- [ ] No one-sentence paragraphs in sequence
- [ ] End of post has 2–3 internal CTAs (signup, playground, pricing, docs)
- [ ] All internal links use `<Link href="...">`
- [ ] Build succeeds (`npm run build` in the landing app)
- [ ] Page loads at the canonical URL and returns 200
