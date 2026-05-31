import Link from 'next/link';

const footerLinks = {
  Product: [
    { href: '/products/youtube', label: 'YouTube Transcript' },
    { href: '/products/signup-risk', label: 'Signup Risk' },
    { href: '/products/rendering', label: 'Rendering' },
    { href: '/products/site-audit', label: 'Site Audit' },
    { href: '/pricing', label: 'Pricing' },
  ],
  Resources: [
    { href: '/tools/youtube-transcript', label: 'Transcript Tool' },
    { href: '/for-developers', label: 'For Developers' },
    { href: '/docs', label: 'Documentation' },
    { href: '/docs/getting-started/quickstart', label: 'Quickstart' },
    { href: '/playground', label: 'API Playground' },
    { href: '/blog', label: 'Blog' },
  ],
  Company: [
    { href: '/blog', label: 'Blog' },
    { href: '/products', label: 'Products' },
    { href: '/pricing', label: 'Pricing' },
  ],
  Legal: [
    { href: '/legal/terms', label: 'Terms of Service' },
    { href: '/legal/privacy', label: 'Privacy Policy' },
    { href: '/legal/acceptable-use', label: 'Acceptable Use' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-3 text-sm font-semibold text-zinc-900">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-600 transition-colors hover:text-zinc-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 space-y-3 border-t border-zinc-200 pt-8">
          <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-zinc-500">
            APIScout is a trading name of Pro Outsource Ltd, a company registered in
            England and Wales (company no. 16166040). Registered office: Unit 82a James
            Carter Road, Bury St Edmunds, England, IP28 7DE. Contact:{' '}
            <a href="mailto:support@apiscout.net" className="underline hover:text-zinc-700">
              support@apiscout.net
            </a>
            .
          </p>
          <p className="text-center text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Pro Outsource Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
