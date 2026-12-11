import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { BOOKING_ATTORNEYS, CASE_TOPICS, attorneyByKey, isAttorneyKey } from '../lib/booking-attorneys';
import { bookConsult, bookableIds, isConsultKey, openTimes, problemWith, resetEventCache } from '../lib/lunacal-booking';

// Mary (Dec 10 2026): each attorney has a general consultation in Lunacal, so the
// booking page offers "by case type" or "with a specific attorney". Lunacal is
// faked here; no real booking is made.

const SOON = new Date(Date.now() + 3 * 864e5);
SOON.setUTCHours(16, 0, 0, 0);
const SLOT = SOON.toISOString();

// Shaped like Lunacal's event-type list: Arlo's, Yassmin's and Alex's are managed
// team events whose only open times are on each attorney's copy; Mary's is her own.
const EVENT_LIST = {
  data: [
    { id: 15723, slug: 'initial-consultation', teamId: 7, length: 30 },
    { id: 900, slug: 'initial-consultation-with-arlo', teamId: 7, length: 30, children: [{ id: 901 }] },
    { id: 910, slug: 'initial-consultation-with-yassmin', teamId: 7, length: 30, children: [{ id: 911 }] },
    { id: 920, slug: 'initial-consultation-with-alex', teamId: 7, length: 30, children: [{ id: 921 }] },
    { id: 901, slug: 'initial-consultation-with-arlo', teamId: null, length: 30 },
    { id: 930, slug: 'initial-consultation-with-mary-liberty', teamId: null, length: 30 },
  ],
};

function fakeLunacal(list: unknown = EVENT_LIST) {
  const calls: { path: string; body: any }[] = [];
  const impl = (async (url: string, init: any) => {
    const path = String(url).replace('https://app.lunacal.ai/api/', '');
    const body = JSON.parse(init.body);
    calls.push({ path, body });
    const json = (data: unknown) => new Response(JSON.stringify(data), { status: 200 });
    if (path === 'availability') return json({ data: { slots: { day: [{ time: SLOT }] } } });
    if (path === 'event-types/list') return json(list);
    if (path === 'bookings/create') return json({ data: { uid: 'uid-9', user: { name: 'Arlo Harmon' } } });
    return new Response('{}', { status: 404 });
  }) as unknown as typeof fetch;
  return { calls, impl };
}

const REQUEST = {
  caseType: 'attorney-arlo-harmon' as const, start: SLOT, firstName: 'Pat', lastName: 'Fictional',
  email: 'pat@example.test', phone: '(312) 555-0142', notes: 'About my aunt.', topic: 'Uncontested Probate',
};

beforeEach(() => { process.env.LUNACAL_API_KEY = 'test-key'; resetEventCache(); });
afterEach(() => { delete process.env.LUNACAL_API_KEY; });

describe('the attorneys offered', () => {
  it('are the four current attorneys, with no former attorney', () => {
    expect(BOOKING_ATTORNEYS.map((a) => a.name)).toEqual(['Mary Liberty', 'Yassmin Koudmani', 'Alex Siciliano', 'Arlo Harmon']);
    expect(JSON.stringify(BOOKING_ATTORNEYS)).not.toMatch(/Anna|Rafanelli/);
  });

  it('each books on the attorney\'s own Lunacal page, where the open times are', () => {
    for (const a of BOOKING_ATTORNEYS) {
      expect(a.calLink.endsWith(`/${a.slug}`)).toBe(true);
      expect(a.calLink.startsWith('team/')).toBe(false);
      expect(isAttorneyKey(a.key) && isConsultKey(a.key)).toBe(true);
    }
  });
});

describe('finding the calendar to book', () => {
  it('maps a managed team event to the attorney\'s copy, and Mary\'s own event to itself', () => {
    const ids = bookableIds(EVENT_LIST);
    expect(ids['initial-consultation-with-arlo']).toBe(901);
    expect(ids['initial-consultation-with-yassmin']).toBe(911);
    expect(ids['initial-consultation-with-alex']).toBe(921);
    expect(ids['initial-consultation-with-mary-liberty']).toBe(930);
    expect(ids['initial-consultation']).toBe(15723);
  });

  it('asks Lunacal for the attorney\'s open times', async () => {
    const { calls, impl } = fakeLunacal();
    expect(await openTimes('attorney-yassmin-koudmani', new Date(), impl)).toEqual([SLOT]);
    expect(calls.find((c) => c.path === 'availability')!.body.eventTypeId).toBe(911);
  });

  it('says the calendar is unavailable when Lunacal does not list it, so the page shows the Lunacal calendar instead', async () => {
    const { calls, impl } = fakeLunacal({ data: [] });
    await expect(openTimes('attorney-mary-liberty', new Date(), impl)).rejects.toMatchObject({ status: 503 });
    expect(calls.some((c) => c.path === 'availability')).toBe(false);
  });
});

describe('booking with an attorney', () => {
  it('books the attorney\'s copy and puts what it is about in the notes', async () => {
    const { calls, impl } = fakeLunacal();
    const made = await bookConsult(REQUEST, impl);
    expect(made).toEqual({ uid: 'uid-9', start: SLOT, attorney: 'Arlo Harmon' });
    const create = calls.find((c) => c.path === 'bookings/create')!.body;
    expect(create.eventTypeId).toBe(901);
    expect(create.responses.notes).toBe("What it's about: Uncontested Probate\nAbout my aunt.");
    expect(create.responses['t-1773441261693-82wo']).toBeUndefined();
    expect(create.responses['h-1773934665677-zadn']).toBeUndefined();
  });

  it('needs a case type the attorney handles (Mary, Dec 10 2026)', () => {
    expect(problemWith(REQUEST)).toBeNull();
    expect(problemWith({ ...REQUEST, topic: '' })).toMatch(/what the consultation is about/);
    expect(problemWith({ ...REQUEST, topic: 'Divorce' })).toMatch(/this attorney handles/);
    expect(problemWith({ ...REQUEST, topic: 'Guardianship' })).toMatch(/this attorney handles/);
    expect(problemWith({ ...REQUEST, caseType: 'attorney-mary-liberty', topic: 'Contested Probate' })).toMatch(/this attorney handles/);
    expect(problemWith({ ...REQUEST, caseType: 'attorney-mary-liberty', topic: 'Estate Planning' })).toBeNull();
    expect(problemWith({ ...REQUEST, caseType: 'attorney-yassmin-koudmani', topic: 'Guardianship' })).toMatch(/this attorney handles/);
    expect(problemWith({ ...REQUEST, caseType: 'attorney-yassmin-koudmani', topic: 'Real Estate' })).toBeNull();
    expect(problemWith({ ...REQUEST, caseType: 'attorney-anna-rafanelli' as any })).toMatch(/consultation type/);
  });

  it('a team booking still needs no case type answer', () => {
    expect(problemWith({ ...REQUEST, caseType: 'guardianship', topic: undefined })).toBeNull();
  });

  it('every attorney offers at least one case type, all from the page\'s case types', () => {
    for (const a of BOOKING_ATTORNEYS) {
      expect(a.caseTypes.length).toBeGreaterThan(0);
      for (const t of a.caseTypes) expect(CASE_TOPICS).toContain(t);
    }
    expect(attorneyByKey('attorney-mary-liberty')!.caseTypes).toEqual(['Estate Planning', 'Uncontested Probate']);
    expect(attorneyByKey('attorney-mary-liberty')!.caseTypes).not.toContain('Contested Probate');
    expect(attorneyByKey('attorney-arlo-harmon')!.caseTypes).toContain('Real Estate');
  });
});

describe('the booking page', () => {
  const page = readFileSync('app/book-consultation/page.tsx', 'utf8');

  it('offers both ways to book', () => {
    expect(page).toContain('By case type');
    expect(page).toContain('With a specific attorney');
    expect(page).toContain('BOOKING_ATTORNEYS.map');
    expect(page).toContain('topics={attorney.caseTypes}');
  });

  it('keeps a Lunacal calendar for each attorney in case the open times cannot load', () => {
    expect(page).toContain('attorneyEmbedId(a)');
    expect(page).toContain('calLink: "${a.calLink}"');
  });
});
