import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { guardianshipServices, probatePackages, trustAdministrationServices } from '@/lib/services-data';
import { CONTESTED_GUARDIANSHIP_FEE_NOTE, GUARDIANSHIP_FLAT_NOTE, GUARDIANSHIP_HOURLY_NOTE } from '@/lib/pricing';
import { adultGuardianshipFAQs, minorGuardianshipFAQs } from '@/lib/practice-faqs';

describe('requested service pricing', () => {
  it('routes every guardianship to a consultation first, flat or hourly', () => {
    for (const id of ['adult-guardianship', 'minor-guardianship', 'emergency-temporary-adult-guardianship', 'contested-guardianship']) {
      const service = guardianshipServices.find(service => service.id === id)!;
      expect(service.fixedPrice).toBeUndefined();
      expect(service.requiresConsultation).toBe(true);
      const flat = id === 'adult-guardianship' || id === 'minor-guardianship';
      expect(service.note).toContain(flat ? GUARDIANSHIP_FLAT_NOTE : id === 'contested-guardianship' ? CONTESTED_GUARDIANSHIP_FEE_NOTE : GUARDIANSHIP_HOURLY_NOTE);
      expect(service.pricingLabel).toBe(flat ? '$5,000 flat fee' : '$3,500 retainer; hourly billing');
    }
  });
  it('publishes the requested standard probate and annual consulting prices while retaining separate scope', () => {
    expect(probatePackages.find(service => service.id === 'standard-probate')?.fixedPrice).toBe(5500);
    const consulting = trustAdministrationServices[0];
    expect(consulting.pricingLabel).toBe('$3,500 / Year');
    expect(consulting.description).toContain('ten attorney hours');
    expect(consulting.note).toContain('separate written engagement');
  });
  it('keeps FAQ schema and the downloadable sheet clear about the flat fee and the hourly retainers', () => {
    for (const faqs of [adultGuardianshipFAQs, minorGuardianshipFAQs]) {
      const cost = faqs.find(faq => faq.question.startsWith('How much does'))!;
      expect(cost.answer).toContain('$5,000 flat fee');
    }
    const sheet = readFileSync('public/pricing-sheet.html', 'utf8');
    expect(sheet).toContain('Medicaid Asset Protection Trust');
    expect(sheet.match(/retainer; hourly billing/g)).toHaveLength(2);
    expect(sheet).not.toContain('Flat fee includes the firm');
  });
});
