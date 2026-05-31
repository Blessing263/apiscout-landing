'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@three-api/shared';
import { Film, BookOpen, Shield, Image, Search, BookMarked } from 'lucide-react';

const sections = [
  {
    label: 'Getting Started',
    icon: BookOpen,
    items: [
      { href: '/docs/getting-started/quickstart', label: 'Quickstart' },
      { href: '/docs/getting-started/authentication', label: 'Authentication' },
      { href: '/docs/getting-started/errors', label: 'Error Handling' },
      { href: '/docs/getting-started/rate-limits', label: 'Rate Limits' },
    ],
  },
  {
    label: 'YouTube Transcript API',
    icon: Film,
    items: [
      { href: '/docs/youtube-transcript', label: 'Overview' },
      { href: '/docs/youtube-transcript/endpoint', label: 'Endpoint Reference' },
    ],
  },
  {
    label: 'Signup Risk API',
    icon: Shield,
    items: [
      { href: '/docs/signup-risk', label: 'Overview' },
      { href: '/docs/signup-risk/endpoint', label: 'Endpoint Reference' },
      { href: '/docs/signup-risk/risk-score-guide', label: 'Risk Score Guide' },
    ],
  },
  {
    label: 'Rendering API',
    icon: Image,
    items: [
      { href: '/docs/rendering', label: 'Overview' },
      { href: '/docs/rendering/screenshot', label: 'Screenshot Endpoint' },
      { href: '/docs/rendering/pdf', label: 'PDF Endpoint' },
    ],
  },
  {
    label: 'Site Audit API',
    icon: Search,
    items: [
      { href: '/docs/site-audit', label: 'Overview' },
      { href: '/docs/site-audit/endpoint', label: 'Endpoint Reference' },
    ],
  },
  {
    label: 'Resources',
    icon: BookMarked,
    items: [
      { href: '/docs/sdks', label: 'SDKs & Libraries' },
      { href: '/docs/error-codes', label: 'Error Code Reference' },
    ],
  },
];

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 overflow-y-auto border-r border-zinc-200 bg-white p-6">
      <Link href="/docs" className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
        <BookOpen className="h-4 w-4" />
        Documentation
      </Link>

      <nav className="mt-6 space-y-8">
        {sections.map((section) => (
          <div key={section.label}>
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <section.icon className="h-3 w-3" />
              {section.label}
            </h3>
            <ul className="mt-2 space-y-1">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'block rounded-md px-3 py-1.5 text-sm transition-colors',
                      pathname === item.href
                        ? 'bg-zinc-100 font-medium text-zinc-900'
                        : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
