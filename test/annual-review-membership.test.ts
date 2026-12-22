import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ESTATE_PLANNING } from '../lib/pricing';
import { allServices } from '../lib/services-data';

// Mary, Dec 22 2026: the $199 annual review membership includes one limited trust amendment a
// year, the same as the membership agreement in the portal.
describe('annual review membership', () => {
  it('is $199 with one limited trust amendment', () => {
    const service = allServices.find((s) => s.id === 'annual-review-membership')!;
    expect(ESTATE_PLANNING.annualReviewMembership).toBe(199);
    expect(service.includes).toContain('One limited trust amendment each year, notarization included');
  });

  it('never promises two amendments', () => {
    for (const file of [
      'app/services-pricing/page.tsx',
      'components/services/CategorizedServices.tsx',
      'components/services/CategorizedServicesDisplay.tsx',
      'lib/services-data.ts',
      'public/pricing-sheet.html',
      'scripts/pricing-sheet.template.html',
    ]) {
      expect(readFileSync(join(__dirname, '..', file), 'utf8'), file).not.toMatch(/two (simple )?(document )?amendments/i);
    }
  });
});
