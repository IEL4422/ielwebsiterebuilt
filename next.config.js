/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.illinoisestatelaw.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
      },
      {
        protocol: 'https',
        hostname: 'www.digitaljournal.com',
      },
      {
        protocol: 'https',
        hostname: 'i.forbesimg.com',
      },
      {
        protocol: 'https',
        hostname: 'www.ap.org',
      },
    ],
  },
  trailingSlash: true,
  async redirects() {
    return [
      // ---------------------------------------------------------------------
      // Host canonicalization: 301 non-www -> www. The site's canonical tags,
      // sitemap, and Open Graph all use the www host, so www is the single
      // authoritative host. Without this, illinoisestatelaw.com/* also served
      // HTTP 200 with identical content, and Google Search Console flagged
      // "Duplicate without user-selected canonical" (the canonical tag alone
      // was a hint Google had not honored since 2026-01). This makes the
      // non-www URL a real redirect so link equity consolidates to www.
      //
      // The `has` host match is anchored to the full host, so www.* does NOT
      // match this rule and no loop occurs. Must stay first.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'illinoisestatelaw.com' }],
        destination: 'https://www.illinoisestatelaw.com/:path*',
        // Explicit 301 (statusCode) rather than `permanent: true`, which Next
        // emits as 308. Google treats 301 and 308 identically for
        // canonicalization; 301 is used here to match the documented intent.
        statusCode: 301,
      },

      // Short URL redirects to practice area pages
      { source: '/probate/', destination: '/chicago-probate-lawyer/', permanent: true },
      { source: '/wills/', destination: '/chicago-wills-lawyer/', permanent: true },
      { source: '/trusts/', destination: '/chicago-revocable-trusts-lawyer/', permanent: true },
      { source: '/powers-of-attorney/', destination: '/chicago-powers-of-attorney-lawyer/', permanent: true },
      { source: '/healthcare-directives/', destination: '/chicago-healthcare-directives-lawyer/', permanent: true },
      { source: '/deeds/', destination: '/chicago-deeds-lawyer/', permanent: true },
      // Prenuptial agreements removed as a practice area (2026-07). Retire all prenup URLs.
      { source: '/prenuptial-agreements/', destination: '/', permanent: true },
      { source: '/chicago-prenuptial-agreements-lawyer/', destination: '/', permanent: true },
      { source: '/blog/protecting-your-future-the-essential-guide-to-prenuptial-agreements-in-illinois/', destination: '/blog/', permanent: true },
      { source: '/real-estate-closings/', destination: '/chicago-real-estate-closings-lawyer/', permanent: true },

      // Short URL redirects to service/utility pages
      { source: '/pricing/', destination: '/services-pricing/', permanent: true },
      { source: '/pricing-packages/', destination: '/services-pricing/', permanent: true },
      { source: '/faq/', destination: '/frequently-asked-questions/', permanent: true },
      { source: '/tax-calculator/', destination: '/illinois-estate-tax-calculator/', permanent: true },
      { source: '/consultation/', destination: '/book-consultation/', permanent: true },
      { source: '/services/', destination: '/services-pricing/', permanent: true },
      { source: '/contact-us/', destination: '/contact/', permanent: true },
      { source: '/getstarted/', destination: '/get-started/', permanent: true },

      // Practice-area consolidation (2026-07): contested probate folded into the
      // Probate hub; adult + minor guardianship folded into the Guardianship hub.
      { source: '/contested-probate-lawyer/', destination: '/chicago-probate-lawyer/#contested', permanent: true },
      { source: '/minor-guardianship-lawyer/', destination: '/guardianship/#minor', permanent: true },

      // Legacy redirects
      { source: '/chicago-uncontested-probate-lawyer/', destination: '/chicago-probate-lawyer/', permanent: true },
      { source: '/homepage/', destination: '/', permanent: true },
      { source: '/post/special-needs-trusts-in-illinois-a-vital-tool-for-protecting-your-loved-ones/', destination: '/', permanent: true },
      { source: '/post/step-by-step-guide-to-the-probate-process-in-kane-county-illinois/', destination: '/', permanent: true },
      { source: '/post/understanding-probate-in-illinois-what-you-need-to-know/', destination: '/', permanent: true },
      { source: '/post/how-much-do-wills-and-trusts-cost/', destination: '/', permanent: true },
      { source: '/specialneeds-planning/', destination: '/', permanent: true },
      { source: '/elmhurst/', destination: '/', permanent: true },
      { source: '/_files/ugd/20efe8_28e07de1ce484511addb986e26765710.docx', destination: '/wp-content/uploads/2025/09/Personal-Property-Memorandum.docx', permanent: true },
      { source: '/ook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/', destination: '/blog/cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/', permanent: true },
      { source: '/asset-protection/', destination: '/', permanent: true },
      { source: '/elder-law/', destination: '/blog/legal-considerations-for-aging-adults/', permanent: true },
      { source: '/estatetaxes/', destination: '/', permanent: true },
      { source: '/executor-administrator-guide/', destination: '/', permanent: true },
      { source: '/digital-asset-inventory-tool/', destination: '/', permanent: true },
      { source: '/trust-funding-checklist/', destination: '/', permanent: true },
      { source: '/guidebook-request/', destination: '/', permanent: true },
      { source: '/glossary/', destination: '/learning-center/', permanent: true },
      { source: '/glossary/:slug/', destination: '/learning-center/:slug/', permanent: true },

      // Legacy WordPress blog URLs (2026-12). These posts now live under /blog/,
      // but their old root URLs 404'd, and some posts still linked to them.
      // The Cook County probate forms post was among them (reported via website chat).
      { source: '/7-overlooked-steps-that-make-or-break-an-illinois-estate-plan/', destination: '/blog/7-overlooked-steps-that-make-or-break-an-illinois-estate-plan/', permanent: true },
      { source: '/advantages-and-disadvantages-of-revocable-living-trusts-in-illinois/', destination: '/blog/advantages-and-disadvantages-of-revocable-living-trusts-in-illinois/', permanent: true },
      { source: '/do-you-really-need-a-power-of-attorney-in-illinois-understanding-the-importance-of-a-poa/', destination: '/blog/do-you-really-need-a-power-of-attorney-in-illinois/', permanent: true },
      { source: '/essential-clauses-for-your-illinois-revocable-living-trust/', destination: '/blog/essential-clauses-for-your-illinois-revocable-living-trust/', permanent: true },
      { source: '/how-estate-taxes-work-in-illinois/', destination: '/blog/how-estate-taxes-work-in-illinois/', permanent: true },
      { source: '/selecting-a-trustee-for-your-illinois-revocable-trust/', destination: '/blog/selecting-a-trustee-for-your-illinois-revocable-trust/', permanent: true },
      { source: '/the-financial-impact-of-dying-without-a-will-in-illinois-and-the-value-of-estate-planning/', destination: '/blog/the-financial-impact-of-dying-without-a-will-in-illinois-and-the-value-of-estate-planning/', permanent: true },
      { source: '/trust-funding-check-list/', destination: '/blog/trust-funding-check-list/', permanent: true },
      { source: '/understanding-legal-authority-in-illinois/', destination: '/blog/understanding-legal-authority-in-illinois/', permanent: true },
      { source: '/understanding-the-basics-of-estate-planning/', destination: '/blog/understanding-the-basics-of-estate-planning/', permanent: true },
      { source: '/understanding-the-responsibilities-of-an-estate-executor-in-illinois/', destination: '/blog/understanding-the-responsibilities-of-an-estate-executor-in-illinois/', permanent: true },
      { source: '/key-benefits-of-setting-up-a-trust/', destination: '/blog/what-are-the-key-benefits-of-setting-up-a-trust-in-illinois/', permanent: true },
      { source: '/what-happens-to-your-estate-plan-when-you-get-divorced-and-why-you-should-update-it/', destination: '/blog/what-happens-to-your-estate-plan-when-you-get-divorced-and-why-you-should-update-it/', permanent: true },
      { source: '/what-is-a-simple-estate-plan-in-chicago-illinois/', destination: '/blog/what-is-a-simple-estate-plan-in-chicago-illinois/', permanent: true },
      { source: '/cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/', destination: '/blog/cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/', permanent: true },
      { source: '/step-by-step-guide-to-probate-in-lake-county-illinois/', destination: '/probate/lake-county/', permanent: true },
      { source: '/probate-procedures-in-dupage-cook-kane-and-lake-county-illinois/', destination: '/chicago-probate-lawyer/', permanent: true },
      { source: '/estate-planning-probate-process/', destination: '/chicago-probate-lawyer/', permanent: true },

      // Retired Learning Center guides (2026-07): trademark guide removed and the
      // Prenuptial Agreements guide category retired. 301 the old guide URLs to the index.
      { source: '/learning-center/trademark-registration-guide/', destination: '/learning-center/', statusCode: 301 },
      { source: '/learning-center/what-is-a-prenuptial-agreement-illinois/', destination: '/learning-center/', statusCode: 301 },
      { source: '/learning-center/how-to-create-prenuptial-agreement-illinois/', destination: '/learning-center/', statusCode: 301 },
      { source: '/learning-center/prenuptial-agreement-checklist-illinois/', destination: '/learning-center/', statusCode: 301 },
    ];
  },
};

module.exports = nextConfig;
