import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ESTATE_PLANNING, GUARDIANSHIP_FLAT, GUARDIANSHIP_RETAINER, PROBATE, usd } from '@/lib/pricing';

async function render(branded?: string) {
  vi.resetModules();
  vi.stubEnv('BRANDED_TEXTS_LIVE', branded ?? '');
  const page = await import('@/app/why-we-re-different/page');
  const html = renderToStaticMarkup(<page.default />);
  vi.unstubAllEnvs();
  return { html, text: html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' '), metadata: page.metadata };
}

describe("Why We're Different page", () => {
  it('has a picture for the portal, documents, texts, messages and prices', async () => {
    const { html } = await render();
    for (const name of ['portal-home', 'portal-steps', 'document-review', 'texts', 'message', 'prices']) {
      expect(html).toContain(`data-picture="${name}"`);
    }
    expect(html.match(/Example with made-up names and dates\./g)).toHaveLength(4);
  });

  it('every "on this page" link has its section', async () => {
    const { html } = await render();
    const targets = Array.from(html.matchAll(/href="#([^"]+)"/g), (m) => m[1]);
    expect(targets).toHaveLength(6);
    for (const id of targets) expect(html).toContain(`id="${id}"`);
  });

  // Illinois Rule 7.4(c) and Rule 7.1.
  it('makes no expert, specialist or comparison claim', async () => {
    const { text, metadata } = await render();
    const all = `${text} ${metadata.description}`;
    expect(all).not.toMatch(/\b(expert|expertise|specialist|specialt(y|ies)|specializ\w*|certified|best|better than|number one|#1|unlike (other|traditional)|guarantee\w*)\b/i);
    expect(all).not.toMatch(/focusing exclusively|no hidden fees/i);
  });

  it('reads its prices from the price list and says what is not a flat fee', async () => {
    const { text } = await render();
    for (const n of [ESTATE_PLANNING.willPackageIndividual, ESTATE_PLANNING.trustPackageIndividual, PROBATE.standard]) expect(text).toContain(usd(n));
    expect(text).toContain(`An uncontested guardianship is ${usd(GUARDIANSHIP_FLAT.adultUncontested)}, and a contested one is billed by the hour from a ${usd(GUARDIANSHIP_RETAINER.contested)} retainer`);
    expect(text).toContain('Estate litigation is quoted after a consultation');
  });

  it('keeps the text sign-up terms beside the text section', async () => {
    const { html, text } = await render();
    expect(html).toContain('href="https://portal.illinoisestatelaw.com/text-updates"');
    for (const phrase of ['optional', 'Message frequency varies', 'Msg & data rates may apply', 'HELP', 'STOP']) expect(text).toContain(phrase);
  });

  it('claims the name and logo on texts only once the branded sender is live', async () => {
    const today = await render();
    expect(today.html).not.toContain('data-picture="texts-branded"');
    expect(today.text).not.toMatch(/logo/i);
    const later = await render('on');
    expect(later.html).toContain('data-picture="texts-branded"');
    expect(later.text).toContain('our name and logo appear at the top of the conversation');
  });
});
