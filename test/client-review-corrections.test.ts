import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FIRM, OPENING_HOURS } from '@/lib/seo';
import { A_LA_CARTE, ESTATE_PLANNING } from '@/lib/pricing';

/** Statements that must stay true everywhere on the site (Mary, Dec 27 2026). */
const ROOTS = ['app', 'components', 'lib', 'public'];
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(tsx?|txt|html)$/.test(name) ? [path] : [];
  });
}
const pages = ROOTS.flatMap(files).map((path) => ({ path, text: readFileSync(path, 'utf8') }));
const using = (pattern: RegExp) => pages.filter(({ text }) => pattern.test(text)).map(({ path }) => path);

describe('client-facing statements match the firm’s terms', () => {
  it('never promises a surviving spouse half of every estate', () => {
    expect(using(/spousal claim for 50%/i)).toEqual([]);
    const services = readFileSync('lib/services-data.ts', 'utf8');
    expect(services).toContain('one third if there are descendants, one half if not');
    expect(services).toContain('one half if there are descendants, the entire estate if not');
  });

  it('closes at 1 PM on Fridays everywhere', () => {
    expect(using(/Monday(?:&ndash;|–|-| to )Friday,? 9/)).toEqual([]);
    expect(FIRM.hoursText).toContain('Friday, 9:00 AM to 1:00 PM');
    const friday = OPENING_HOURS.filter((row) => row.dayOfWeek.includes('Friday'));
    expect(friday).toHaveLength(1);
    expect(friday[0].closes).toBe('13:00');
  });

  it('offers new clients virtual consultations only', () => {
    expect(using(/Meet virtually or in person|Virtual (?:&|and|or) in-person/i)).toEqual([]);
  });

  it('lists the trust deed the packages include, not a TODI into the trust', () => {
    expect(using(/TODI\)? of Real Estate to Trust/)).toEqual([]);
    expect(readFileSync(join(process.cwd(), 'scripts/pricing-sheet.template.html'), 'utf8')).not.toMatch(/TODI of Real Estate to Trust/);
  });

  it('describes the standalone trust the way the comparison table does', () => {
    expect(using(/includes only the revocable living trust document itself/)).toEqual([]);
    const table = readFileSync('app/compare-packages/page.tsx', 'utf8').split("name: 'À La Carte Trust'")[1];
    expect(table).toMatch(/'Pour-Over Will': false/);
  });

  it('prices the estate tax add-on at $5,000 and the other standalone trusts at $4,000', () => {
    // Mary 2026-12-29: "$5,000 add on" everywhere.
    expect(A_LA_CARTE.estateTaxPlanningAddOn).toBe(5000);
    expect(ESTATE_PLANNING.irrevocableTrust).toBe(4000);
  });
});
