import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Dec 14 2026: a website visitor reported that the probate form links were not
// working. The Cook County forms post canonicalised and shared an old WordPress
// URL that 404'd, linked to two WordPress-era guides that 404'd, and its court-form
// links go to the Clerk's form library, which is offline after the Clerk's
// November 2026 cybersecurity incident. These checks keep those from coming back.

const BLOG = 'app/blog';
const SITE = 'https://www.illinoisestatelaw.com';
const FORMS_POST = join(BLOG, 'cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law', 'page.tsx');

// eslint-disable-next-line @typescript-eslint/no-var-requires
const nextConfig = require('../next.config.js');

async function redirectFor(source: string): Promise<string | undefined> {
  const rules: Array<{ source: string; destination: string; has?: unknown }> = await nextConfig.redirects();
  return rules.find((r) => r.source === source && !r.has)?.destination;
}

function postDirs(): string[] {
  return readdirSync(BLOG).filter((name) => existsSync(join(BLOG, name, 'page.tsx')) && !name.startsWith('['));
}

describe('blog post URLs', () => {
  it('every post declares its live /blog/ URL as canonical', () => {
    const wrong: string[] = [];
    for (const slug of postDirs()) {
      const src = readFileSync(join(BLOG, slug, 'page.tsx'), 'utf8');
      const m = src.match(/canonical: '([^']+)'/);
      if (m && m[1] !== `${SITE}/blog/${slug}/`) wrong.push(`${slug}: ${m[1]}`);
    }
    expect(wrong).toEqual([]);
  });

  it('old WordPress URLs that posts used to live at redirect to the post', async () => {
    expect(await redirectFor('/cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/')).toBe(
      '/blog/cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/',
    );
    expect(await redirectFor('/ook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/')).toBe(
      '/blog/cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/',
    );
    expect(await redirectFor('/key-benefits-of-setting-up-a-trust/')).toBe(
      '/blog/what-are-the-key-benefits-of-setting-up-a-trust-in-illinois/',
    );
    expect(await redirectFor('/step-by-step-guide-to-probate-in-lake-county-illinois/')).toBe('/probate/lake-county/');
    expect(await redirectFor('/probate-procedures-in-dupage-cook-kane-and-lake-county-illinois/')).toBe(
      '/chicago-probate-lawyer/',
    );
  });

  it('every redirect points at a page that exists', async () => {
    const rules: Array<{ source: string; destination: string; has?: unknown }> = await nextConfig.redirects();
    const legacy = rules.filter((r) => r.destination.startsWith('/blog/') && r.destination !== '/blog/');
    for (const r of legacy) {
      const slug = r.destination.replace(/^\/blog\//, '').replace(/\/$/, '');
      expect(existsSync(join(BLOG, slug, 'page.tsx')), `${r.source} -> ${r.destination}`).toBe(true);
    }
  });
});

describe('Cook County probate forms post', () => {
  const src = readFileSync(FORMS_POST, 'utf8');

  it('no longer links to the WordPress-era guides that 404', () => {
    expect(src).not.toContain('step-by-step-guide-to-probate-in-lake-county-illinois');
    expect(src).not.toContain('probate-procedures-in-dupage-cook-kane-and-lake-county-illinois');
    expect(src).toContain('href="/probate/cook-county/"');
  });

  it('shares the live URL', () => {
    expect(src).not.toContain(`${SITE}/cook-county-probate-paperwork`);
  });

  it('uses one spelling of the Clerk form path', () => {
    expect(src).not.toContain('cookcountyclerkofcourt.org/Forms/');
  });

  it('tells visitors when the Clerk form library is offline', () => {
    expect(src).toMatch(/CLERK_FORMS_LIBRARY_OFFLINE = (true|false)/);
    expect(src).toContain('id="clerk-forms-offline-notice"');
    expect(src).toContain('tel:3126036441');
  });
});
