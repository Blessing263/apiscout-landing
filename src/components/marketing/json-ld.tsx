/** JSON-LD structured data for Google: Organization + WebApplication markup.
 *  Renders once in the root layout. All content is hardcoded — no user input. */
export function JsonLd() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'APIScout',
        url: 'https://apiscout.net',
        description:
          'Developer API platform for YouTube transcript extraction, signup risk scoring, web page rendering, and site auditing.',
        email: 'support@apiscout.net',
        parentOrganization: {
          '@type': 'Organization',
          name: 'Pro Outsource Ltd',
          url: 'https://find-and-update.company-information.service.gov.uk/company/16166040',
        },
      },
      {
        '@type': 'WebApplication',
        name: 'APIScout',
        url: 'https://apiscout.net',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'ALL',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description: 'Free plan with 25 tokens/month. Paid plans from $15/month.',
        },
        featureList: [
          'YouTube Transcript Extraction & AI Organization',
          'Signup Risk Scoring API',
          'URL-to-PNG/PDF Rendering',
          'Website Technology & SEO Auditing',
        ],
      },
    ],
  };

  return (
    <script
      id="json-ld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
