import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContestedEventFeeMenu } from '@/components/services/ContestedEventFeeMenu';
import { CONTESTED_EVENT_FEES } from '@/lib/pricing';

describe('contested event-based flat fees', () => {
  it('keeps the public list ordered from least to most expensive', () => {
    const amounts = CONTESTED_EVENT_FEES.map((fee) => fee.amount);
    expect(amounts).toEqual([...amounts].sort((a, b) => a - b));
  });

  it('is the contested guardianship list, and no longer prices will contests', () => {
    const html = renderToStaticMarkup(<ContestedEventFeeMenu />);
    expect(html).toContain('Contested guardianship starts with $5,000');
    expect(html).toContain('do not apply to Contested Probate');
    expect(html).not.toMatch(/Will Contest|Formal Proof of Will|Contested Heirship/);
    expect(html).toContain('Deposition');
    expect(html).toContain('Contested cases may incur additional flat fees');
    expect(html).toContain('No automatic or duplicate charges');
  });
});
