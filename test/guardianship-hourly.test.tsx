import React from 'react';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { feeStructureFor } from '@/lib/fee-structure';
import { GUARDIANSHIP_RATES_TEXT } from '@/lib/pricing';
import { guardianshipServices, probatePackages } from '@/lib/services-data';

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

describe('guardianship is hourly with a retainer (Mary, Dec 22 2026)', () => {
  it('treats contested and uncontested guardianship the same, and leaves probate flat', () => {
    expect(feeStructureFor('contested', 'guardianship')).toBe('hourly-retainer');
    expect(feeStructureFor('uncontested', 'guardianship')).toBe('hourly-retainer');
    expect(feeStructureFor('contested')).toBe('flat');
    expect(probatePackages.find((service) => service.id === 'probate-guardianship')?.fixedPrice).toBe(7500);
    expect(guardianshipServices.find((service) => service.id === 'annual-report-ward')?.fixedPrice).toBe(750);
  });

  it('publishes no contested guardianship flat fee or event-fee list anywhere', () => {
    const files = [...walk('app'), ...walk('components'), ...walk('lib')].filter((path) => /\.tsx?$/.test(path));
    for (const path of [...files, 'public/llms.txt', 'public/pricing-sheet.html', 'scripts/pricing-sheet.template.html']) {
      expect(readFileSync(path, 'utf8'), path).not.toMatch(/contested-event-fees|CONTESTED_EVENT_FEES|guardianshipInitialFlatFee|listed litigation event|defined initial scope|event-based|flat-fee scope/i);
    }
  });

  it('publishes no old guardianship retainer or emergency add-on', () => {
    // Mary, Dec 22 2026: $3,500 for every guardianship, replenished at $1,500.
    const files = [...walk('app'), ...walk('components'), ...walk('lib')].filter((path) => /\.tsx?$/.test(path));
    for (const path of [...files, 'public/llms.txt', 'public/pricing-sheet.html']) {
      expect(readFileSync(path, 'utf8'), path).not.toMatch(/\$5,000(?:\*\*)? retainer|emergency (?:temporary-guardianship )?add-on|emergencyTemporaryAddOn|\$7,500 (?:initially|initial retainer)/i);
    }
  });

  it('shows the retainer and hourly rates on the pricing page', async () => {
    const { default: PricingPage } = await import('@/app/services-pricing/page');
    const html = renderToStaticMarkup(<PricingPage />);
    expect(html).toContain('$3,500 retainer; hourly billing');
    expect(html).toContain(`${GUARDIANSHIP_RATES_TEXT}`);
    expect(html).toContain('$375 per attorney hour ($325 for cases filed in Cook County) and $175 per paralegal hour');
    expect(html).toContain('the court must approve them first and may allow less than the amount billed');
    expect(html).toContain('When the balance reaches $1,500, it is replenished to $3,500');
  });
});
