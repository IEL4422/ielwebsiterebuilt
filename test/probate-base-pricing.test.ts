import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { CONTESTED, CONTESTED_EVENT_FEES, CONTESTED_FEE_NOTE, CONTESTED_PROBATE_FEE_NOTE, CONTESTED_GUARDIANSHIP_FEE_NOTE, DISPUTED_PROBATE_FEE_NOTE, LITIGATION_OF_ESTATE_FEE_NOTE, PROBATE, usd } from '../lib/pricing';
import { hasOnlineDiscount, packagePriceText } from '../lib/online-signup';
import { buyHref, portalHandoffUrl } from '../lib/portal-handoff';
import { RESULT_RULES, recommend } from '../lib/service-quiz';
import { probatePackages, guardianshipServices } from '../lib/services-data';

const source = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('prospective probate base pricing', () => {
  it('offers Standard at $5,000, Contested at $6,250 and Litigation of Estate by quote', () => {
    expect(PROBATE.standard).toBe(5000);
    expect(probatePackages.find(service => service.id === 'standard-probate')?.fixedPrice).toBe(5000);
    expect(PROBATE.contestedProbateFlatFee).toBe(6250);
    const contested = probatePackages.find(service => service.id === 'contested-probate');
    expect(contested?.fixedPrice).toBe(6250);
    expect(contested?.pricingLabel).toBeUndefined();
    expect(contested?.includes).toContain('Negotiation with heirs and other attorneys');
    const litigation = probatePackages.find(service => service.id === 'litigation-of-estate');
    expect(litigation?.pricingLabel).toBe('Varies');
    expect(litigation?.fixedPrice).toBeUndefined();
    expect(litigation?.requiresConsultation).toBe(true);
    // The three base packages sit together.
    const ids = probatePackages.map(service => service.id);
    const at = ids.indexOf('standard-probate');
    expect(ids.slice(at, at + 3)).toEqual(['standard-probate', 'contested-probate', 'litigation-of-estate']);
    expect(PROBATE.largeEstateBase).toBe(5000);
    expect(PROBATE.largeEstatePercent).toBe(0.5);
    expect(PROBATE.largeEstateThreshold).toBe(4000000);
    expect(CONTESTED.guardianshipInitialFlatFee).toBe(5000);
    expect(guardianshipServices.find(service => service.id === 'contested-guardianship')?.pricingLabel).toBe('Starts with $5,000');
  });

  it('keeps the contested guardianship event amounts, and no will or estate event fees', () => {
    expect(CONTESTED_EVENT_FEES.map(fee => [fee.id, fee.amount])).toEqual([
      ['subpoena', 750], ['nonroutine-unopposed-motion', 1250], ['discovery-citation', 3500],
      ['deposition', 3500], ['contested-motion', 3500], ['mediation', 3500],
      ['initial-contested-scope', 5000], ['written-discovery', 5000], ['extended-expert-deposition', 5000],
      ['dispositive-motion', 5000], ['evidentiary-hearing', 5000],
      ['asset-recovery-title-citation', 20000], ['fiduciary-removal-surcharge', 25000],
    ]);
    for (const note of [CONTESTED_PROBATE_FEE_NOTE, DISPUTED_PROBATE_FEE_NOTE, CONTESTED_FEE_NOTE]) {
      expect(note).toContain('$6,250 flat fee that includes negotiation with heirs and other attorneys');
      expect(note).not.toContain('$5,500');
    }
    expect(LITIGATION_OF_ESTATE_FEE_NOTE).toContain('case by case basis');
    expect(CONTESTED_GUARDIANSHIP_FEE_NOTE).toContain('$5,000');
  });

  it('sells Contested Probate online but sends Litigation of Estate and any quiz dispute to a consultation', () => {
    const contested = probatePackages.find(service => service.id === 'contested-probate');
    expect(contested?.requiresConsultation).toBeFalsy();
    expect(packagePriceText('contested-probate')).toBe('$6,250');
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
    expect(sheet).toMatch(/Large Estate Probate<\/div>[\s\S]*?\$5,000 \+ 0\.5% of Estate Value/);
    expect(source('public/llms.txt')).toContain('**$5,000 plus 0.5% of estate value**');
    expect(source('public/llms.txt')).not.toContain('$6,500 plus 0.5%');
    expect(sheet).not.toContain('$6,500 + 0.5%');
    expect(sheet).toMatch(/Standard Probate<\/div>[\s\S]*?<td class="price">\$5,000<\/td>/);
    expect(sheet).toMatch(/Contested Probate<\/div>[\s\S]*?<td class="price">\$6,250<\/td>/);
    expect(sheet).toMatch(/Litigation of Estate<\/div>[\s\S]*?<td class="price">Varies<\/td>/);
    for (const text of [sheet, source('public/llms.txt')]) expect(text).not.toContain('$5,500');
    expect(sheet).toMatch(/Contested Guardianship<\/div>[\s\S]*?Starts with \$5,000/);
    expect(source('public/llms.txt')).toContain('**$5,000** Standard Probate');
  });
});
