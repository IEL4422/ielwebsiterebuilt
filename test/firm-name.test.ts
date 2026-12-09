import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Mary, Dec 9 2026: the firm's name is "Illinois Estate Law" everywhere on the
// website, never "Illinois Estate Plan". Ordinary phrases such as "your Illinois
// estate plan" or "Illinois estate planning" describe a client's plan and stay.
const ROOTS = ['app', 'components', 'lib', 'public'];
const EXT = /\.(tsx?|jsx?|mjs|json|txt|html|md|xml)$/;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : EXT.test(name) ? [path] : [];
  });
}

// Uses that read as the firm's own name.
const FIRM_NAME_MISUSE = [
  /\b(choose|at|with|contact|call|hire|join|from|by) Illinois Estate Plan(ning)?\b(?! (attorney|lawyer|law|document|basics|checklist|guide|process|strateg))/i,
  /Illinois Estate Plan(ning)?('s| LLC| Law Firm| Firm\b| team)/i,
  /(©|copyright)[^\n]{0,20}Illinois Estate Plan/i,
  /illinoisestateplan(ning)?\.com/i,
];

describe('firm name on the website', () => {
  const sources = ROOTS.flatMap(files);

  it('scans the site source', () => {
    expect(sources.length).toBeGreaterThan(100);
  });

  it('never calls the firm "Illinois Estate Plan"', () => {
    const hits: string[] = [];
    for (const file of sources) {
      const text = readFileSync(file, 'utf8');
      for (const pattern of FIRM_NAME_MISUSE) {
        const m = text.match(pattern);
        if (m) hits.push(`${file}: ${m[0]}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it('asks "Why Choose Illinois Estate Law?" on the why-we-are-different page', () => {
    const page = readFileSync('app/why-we-re-different/page.tsx', 'utf8');
    expect(page).toContain('Why Choose Illinois Estate Law?');
    expect(page).not.toMatch(/Illinois Estate Plan\b/);
  });
});
