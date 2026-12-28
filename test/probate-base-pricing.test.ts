import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { CONTESTED_FEE_NOTE, CONTESTED_PROBATE_FEE_NOTE, CONTESTED_GUARDIANSHIP_FEE_NOTE, DISPUTED_PROBATE_FEE_NOTE, GUARDIANSHIP_RATES, GUARDIANSHIP_RETAINER, LITIGATION_OF_ESTATE_FEE_NOTE, PROBATE, usd } from '../lib/pricing';
import { hasOnlineDiscount, packagePriceText } from '../lib/online-signup';
import { buyHref, portalHandoffUrl } from '../lib/portal-handoff';
import { RESULT_RULES, recommend } from '../lib/service-quiz';
import { probatePackages, guardianshipServices } from '../lib/services-data';

const source = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('prospective probate base pricing', () => {
  it('offers Standard at $5,500, Contested at $7,250 and Litigation of Estate by quote', () => {
    expect(PROBATE.standard).toBe(5500);
    expect(probatePackages.find(service => service.id === 'standard-probate')?.fixedPrice).toBe(5500);
    expect(PROBATE.contestedProbateFlatFee).toBe(7250);
    const contested = probatePackages.find(service => service.id === 'contested-probate');
    expect(contested?.fixedPrice).toBe(7250);
    expect(contested?.pricingLabel).toBeUndefined();
    expect(contested?.includes).toContain('Negotiation, collaboration and settlement discussions with heirs, other parties and their attorneys');
    const litigation = probatePackages.find(service => service.id === 'litigation-of-estate');
    expect(litigation?.pricingLabel).toBe('Varies');
    expect(litigation?.fixedPrice).toBeUndefined();
    expect(litigation?.requiresConsultation).toBe(true);
    // The three base packages sit together.
    const ids = probatePackages.map(service => service.id);
    const at = ids.indexOf('standard-probate');
    expect(ids.slice(at, at + 3)).toEqual(['standard-probate', 'contested-probate', 'litigation-of-estate']);
    // Mary, 2026-12-27: no separate package for estates over $4 million.
    expect(ids).not.toContain('large-estate-probate');
    expect(probatePackages.find(service => service.id === 'standard-probate')?.subtitle).toBe('Uncontested estates of any size');
    expect(GUARDIANSHIP_RETAINER).toEqual({ adultUncontested: 3500, minorUncontested: 3500, contested: 3500, replenishAt: 1500 });
    expect(guardianshipServices.find(service => service.id === 'contested-guardianship')?.pricingLabel).toBe('$3,500 retainer; hourly billing');
  });

  it('states one fee for contested probate and hourly billing for contested guardianship', () => {
    for (const note of [CONTESTED_PROBATE_FEE_NOTE, DISPUTED_PROBATE_FEE_NOTE, CONTESTED_FEE_NOTE]) {
      expect(note).toContain('$7,250 flat fee that includes negotiation, collaboration and settlement discussions with heirs, other parties and their attorneys');
      expect(note).not.toContain('$6,250');
    }
    expect(LITIGATION_OF_ESTATE_FEE_NOTE).toContain('case by case basis');
    expect(CONTESTED_GUARDIANSHIP_FEE_NOTE).toContain(`$3,500 retainer with hourly billing, at ${usd(GUARDIANSHIP_RATES.guardianshipAttorneyHourly)} per attorney hour and ${usd(GUARDIANSHIP_RATES.guardianshipParalegalHourly)} per paralegal hour`);
  });

  it('sells Contested Probate online but sends Litigation of Estate and any quiz dispute to a consultation', () => {
    const contested = probatePackages.find(service => service.id === 'contested-probate');
    expect(contested?.requiresConsultation).toBeFalsy();
    expect(packagePriceText('contested-probate')).toBe('$7,250');
    expect(new URL(portalHandoffUrl('contested-probate') as string).searchParams.get('package')).toBe('contested-probate');
    expect(packagePriceText('litigation-of-estate')).toBeNull();
    expect(portalHandoffUrl('litigation-of-estate')).toBeNull();
    expect(hasOnlineDiscount('litigation-of-estate')).toBe(false);
    expect(buyHref('litigation-of-estate', { source: 'test' })).toContain('/start-online/?service=litigation-of-estate');
    // The service finder still sends any dispute to a consultation.
    for (const dispute of ['yes', 'notSure']) {
      expect(recommend({ situation: 'death', docs: 'will', dispute }).type).toBe('consult');
    }
    expect(RESULT_RULES.some(rule => rule.result.type === 'package' && rule.result.serviceId === 'contested-probate')).toBe(false);
    // Its standard probate result is priced from lib/pricing.ts.
    expect(packagePriceText('standard-probate')).toBe(usd(PROBATE.standard));
  });

  it('keeps the generated pricing sheet and AI summary aligned', () => {
    const sheet = source('public/pricing-sheet.html');
    expect(sheet).toMatch(/Standard Probate<\/div>[\s\S]*?<td class="price">\$5,500<\/td>/);
    expect(sheet).toMatch(/Contested Probate<\/div>[\s\S]*?<td class="price">\$7,250<\/td>/);
    expect(sheet).toMatch(/Litigation of Estate<\/div>[\s\S]*?<td class="price">Varies<\/td>/);
    for (const text of [sheet, source('public/llms.txt')]) {
      expect(text).not.toContain('$6,250');
      expect(text).not.toMatch(/Large Estate Probate|0\.5%|\$4,000,000 or less/);
    }
    expect(sheet).toMatch(/Contested Guardianship<\/div>[\s\S]*?<td class="price">\$3,500<span class="price-note">retainer; hourly billing/);
    expect(source('public/llms.txt')).toContain('**$5,500** Standard Probate');
  });
});
