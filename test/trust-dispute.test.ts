/**
 * Trust Dispute Negotiation (Mary, Dec 29 2026): a $3,500 flat fee for demand letters and
 * settlement negotiations. Every place that offers it says the firm does no trust litigation
 * and files nothing with a court.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TRUST_ADMIN, TRUST_DISPUTE_LIMITS, usd } from '../lib/pricing';
import { allServices } from '../lib/services-data';
import { buyButtonLabel, packagePriceText } from '../lib/online-signup';
import { portalHandoffUrl } from '../lib/portal-handoff';

const ID = 'trust-dispute-negotiation';
const read = (file: string) => readFileSync(join(__dirname, '..', file), 'utf8');
const NO_LITIGATION = /not\W+handle trust litigation/i;
const NO_FILING = /(not\W+file|or file)\s+anything with a court/i;

describe('Trust Dispute Negotiation', () => {
  it('is a $3,500 flat fee that starts in the portal', () => {
    expect(TRUST_ADMIN.disputeNegotiation).toBe(3500);
    expect(packagePriceText(ID)).toBe('$3,500');
    expect(buyButtonLabel(ID)).toBe('Start my trust dispute, $3,500');
    const url = new URL(portalHandoffUrl(ID) as string);
    expect(url.searchParams.get('service')).toBe('trust-administration');
    expect(url.searchParams.get('package')).toBe(ID);
  });

  it('lists only out-of-court work and says so', () => {
    const service = allServices.find((s) => s.id === ID)!;
    expect(service.fixedPrice).toBe(TRUST_ADMIN.disputeNegotiation);
    expect(service.includes.join(' ')).toMatch(/Demand letters.*Settlement negotiations/s);
    expect(service.includes.join(' ')).not.toMatch(/petition|hearing|court|litigation/i);
    expect(service.note).toBe(TRUST_DISPUTE_LIMITS);
    expect(TRUST_DISPUTE_LIMITS).toMatch(NO_LITIGATION);
    expect(TRUST_DISPUTE_LIMITS).toMatch(NO_FILING);
    expect(TRUST_DISPUTE_LIMITS).toContain('does not extend a court deadline');
  });

  it.each([
    'components/services/CategorizedServices.tsx',
    'components/services/CategorizedServicesDisplay.tsx',
  ])('%s shows the price and the limits', (file) => {
    const card = read(file).split("name: 'Trust Dispute Negotiation'")[1].slice(0, 1200);
    expect(card).toContain('TRUST_ADMIN.disputeNegotiation');
    expect(card).toContain('note: TRUST_DISPUTE_LIMITS');
  });

  it.each(['public/llms.txt', 'public/pricing-sheet.html', 'app/illinois-estate-law-answers/page.tsx'])(
    '%s states the price, no litigation and no court filing',
    (file) => {
      const text = read(file);
      const at = text.search(/Trust Dispute Negotiation|help with a trust dispute\?/);
      expect(at).toBeGreaterThan(-1);
      const near = text.slice(at, at + 1200);
      expect(near).toContain(usd(TRUST_ADMIN.disputeNegotiation));
      expect(near).toMatch(NO_LITIGATION);
      expect(near).toMatch(NO_FILING);
    },
  );
});
