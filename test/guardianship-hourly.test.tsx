import React from 'react';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { feeStructureFor } from '@/lib/fee-structure';
import { GUARDIANSHIP_FLAT_NOTE, GUARDIANSHIP_RATES_TEXT, GUARDIANSHIP_TURNS_CONTESTED_NOTE } from '@/lib/pricing';
import { guardianshipServices, probatePackages } from '@/lib/services-data';

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

describe('uncontested guardianship is $5,000 flat, contested is hourly with a retainer (Mary, Dec 30 2026)', () => {
  it('bills only contested guardianship hourly, and leaves probate flat', () => {
    expect(feeStructureFor('contested', 'guardianship')).toBe('hourly-retainer');
    expect(feeStructureFor('uncontested', 'guardianship')).toBe('flat');
    expect(feeStructureFor('contested')).toBe('flat');
    expect(probatePackages.find((service) => service.id === 'probate-guardianship')?.fixedPrice).toBe(8000);
    expect(guardianshipServices.find((service) => service.id === 'annual-report-ward')?.fixedPrice).toBe(750);
  });

  it('publishes no contested guardianship flat fee or event-fee list anywhere', () => {
    const files = [...walk('app'), ...walk('components'), ...walk('lib')].filter((path) => /\.tsx?$/.test(path));
    for (const path of [...files, 'public/llms.txt', 'public/pricing-sheet.html', 'scripts/pricing-sheet.template.html']) {
      expect(readFileSync(path, 'utf8'), path).not.toMatch(/contested-event-fees|CONTESTED_EVENT_FEES|guardianshipInitialFlatFee|listed litigation event|defined initial scope|event-based|flat-fee scope/i);
    }
  });

  it('publishes no old guardianship retainer or emergency add-on', () => {
    // Mary, Dec 22 2026: $3,500, replenished at $1,500, for hourly guardianship.
    const files = [...walk('app'), ...walk('components'), ...walk('lib')].filter((path) => /\.tsx?$/.test(path));
    for (const path of [...files, 'public/llms.txt', 'public/pricing-sheet.html']) {
      expect(readFileSync(path, 'utf8'), path).not.toMatch(/\$5,000(?:\*\*)? retainer|emergency (?:temporary-guardianship )?add-on|emergencyTemporaryAddOn|\$7,500 (?:initially|initial retainer)/i);
    }
  });

  it('never says an uncontested guardianship is hourly', () => {
    const files = [...walk('app'), ...walk('components'), ...walk('lib')].filter((path) => /\.tsx?$/.test(path));
    for (const path of [...files, 'public/llms.txt', 'public/pricing-sheet.html', 'scripts/pricing-sheet.template.html']) {
      expect(readFileSync(path, 'utf8'), path).not.toMatch(/contested or (?:not|uncontested)[,— ]+(?:use|require|is |are )|every (?:standalone )?guardianship[^.]{0,40}retainer|guardianship is (?:always )?billed (?:hourly|by the hour)|\.(?:adult|minor)Uncontested\)\}(?:<\/strong>)? retainer|separate guardianship \(retainer|unlike the standalone guardianship/i);
    }
  });

  it('says what the flat fee leaves out and what a contested case means', () => {
    expect(GUARDIANSHIP_FLAT_NOTE).toBe('An uncontested adult or minor guardianship is a $5,000 flat fee in every Illinois county. Court filing fees, bond premiums and guardian ad litem fees are separate.');
    expect(GUARDIANSHIP_TURNS_CONTESTED_NOTE).toContain('billed hourly with a $3,500 retainer, before contested work begins. Any part of the flat fee not yet earned is credited toward that retainer.');
    for (const id of ['adult-guardianship', 'minor-guardianship']) {
      const service = guardianshipServices.find((row) => row.id === id)!;
      expect(service.pricingLabel).toBe('$5,000 flat fee');
      expect(service.note).toContain(GUARDIANSHIP_TURNS_CONTESTED_NOTE);
      expect(service.requiresConsultation).toBe(true);
    }
  });

  it('shows the flat fee, the retainer and the hourly rates on the pricing page', async () => {
    const { default: PricingPage } = await import('@/app/services-pricing/page');
    const html = renderToStaticMarkup(<PricingPage />);
    expect(html).toContain('$5,000 flat fee');
    expect(html).toContain('$3,500 retainer; hourly billing');
    expect(html).toContain(`${GUARDIANSHIP_RATES_TEXT}`);
    expect(html).toContain('for cases filed in Cook County');
    expect(html).toContain('the court must approve them first and may allow less than the amount billed');
    expect(html).toContain('When the balance reaches $1,500, it is replenished to $3,500');
  });
});
