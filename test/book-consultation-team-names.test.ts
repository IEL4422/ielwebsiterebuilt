import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Mary, Dec 9 2026: the consultation booking page names a team for each
// consultation type ("You'll be meeting with our probate team"), never an attorney.
// Dec 10 2026: visitors can also choose to book with one attorney; those names
// come from lib/booking-attorneys.ts, so the case-type path still names no one.
describe('book consultation page', () => {
  // Comments are left out: only what the page shows or uses counts.
  const text = readFileSync('app/book-consultation/page.tsx', 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');

  it('names no attorney', () => {
    for (const name of ['Mary', 'Liberty', 'Yassmin', 'Koudmani', 'Alex', 'Siciliano', 'Arlo', 'Harmon']) {
      expect(text).not.toMatch(new RegExp(`\\b${name}\\b`));
    }
  });

  it('gives every consultation type a team', () => {
    const teams = [...text.matchAll(/bookWith: '([^']+)'/g)].map((m) => m[1]);
    expect(teams.length).toBe(7);
    for (const team of teams) expect(team).toMatch(/^our .+ team$/);
  });
});
