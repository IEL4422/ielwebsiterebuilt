import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

describe('Litigation of Estate pricing card', () => {
  it('offers only a consultation, never an online start', async () => {
    const { ServicesPricingModern } = await import('@/components/services/ServicesPricingModern');
    const html = renderToStaticMarkup(<ServicesPricingModern />);
    const start = html.indexOf('>Litigation of Estate</h3>');
    expect(start).toBeGreaterThan(-1);
    const next = html.indexOf('<h3', start);
    const card = html.slice(start, next === -1 ? undefined : next);
    expect(card).toContain('Varies');
    expect(card).toContain('Book a Consult');
    expect(card).toContain('A consultation is required before we can quote your fee.');
    expect(card).not.toContain('Get Started');
    expect(card).not.toContain('Start online without a consultation');
    expect(html).not.toContain('service=litigation-of-estate');
    // The other two base packages still start online.
    expect(html).toContain('package=standard-probate');
    expect(html).toContain('package=contested-probate');
  });
});
