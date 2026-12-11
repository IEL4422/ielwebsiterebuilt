/**
 * Booking a consultation with one chosen attorney.
 *
 * Mary (Dec 10 2026): each attorney now has a general consultation in Lunacal, so
 * a visitor can book by case type (a team, see app/book-consultation) OR with a
 * specific attorney. This file is the attorney list for that second path.
 *
 * The team-level copies of Arlo's, Yassmin's and Alex's consultations are Lunacal
 * "managed" events: the team page shows no open times for them, only each
 * attorney's own copy does. So `calLink` is the attorney's own page. Mary's is an
 * event on her own calendar. Checked on the live booking pages Dec 10 2026.
 *
 * Plain data, safe for the browser: no keys here.
 */

export type AttorneyKey =
  | 'attorney-mary-liberty'
  | 'attorney-yassmin-koudmani'
  | 'attorney-alex-siciliano'
  | 'attorney-arlo-harmon';

export interface BookingAttorney {
  key: AttorneyKey;
  name: string;
  firstName: string;
  title: string;
  /** A short note under their name, if any. */
  note?: string;
  photo: string;
  photoPosition?: string;
  /** The Lunacal event's slug. */
  slug: string;
  /** The attorney's own booking page on Lunacal (username/slug). */
  calLink: string;
  /**
   * The case types this attorney takes consultations for (Mary, Dec 10 2026: a
   * visitor must pick one, and only the attorney's own case types are offered,
   * so no one is booked for work the attorney doesn't do). Labels match the
   * booking page's case-type cards. The staff portal keeps the same list in
   * frontend/src/constants/attorneyLunacal.js; change both together.
   */
  caseTypes: CaseTopic[];
}

/** Every case type a consultation can be about, in the booking page's order. */
export const CASE_TOPICS = [
  'Estate Planning',
  'Trust Administration',
  'Real Estate',
  'Uncontested Probate',
  'Contested Probate',
  'Guardianship',
  'Small Business',
] as const;
export type CaseTopic = (typeof CASE_TOPICS)[number];

export const BOOKING_ATTORNEYS: BookingAttorney[] = [
  {
    key: 'attorney-mary-liberty',
    name: 'Mary Liberty',
    firstName: 'Mary',
    title: 'Founding Attorney & Owner',
    photo: 'https://i.imgur.com/6wIB2nu.jpeg',
    slug: 'initial-consultation-with-mary-liberty',
    calLink: 'illinoisestatelaw/initial-consultation-with-mary-liberty',
    caseTypes: ['Estate Planning', 'Uncontested Probate'],
  },
  {
    key: 'attorney-yassmin-koudmani',
    name: 'Yassmin Koudmani',
    firstName: 'Yassmin',
    title: 'Senior Attorney',
    photo: 'https://i.imgur.com/awwM5UZ.jpeg',
    note: 'Fluent in Arabic',
    slug: 'initial-consultation-with-yassmin',
    calLink: 'yassmin/initial-consultation-with-yassmin',
    caseTypes: ['Estate Planning', 'Trust Administration', 'Real Estate', 'Small Business'],
  },
  {
    key: 'attorney-alex-siciliano',
    name: 'Alex Siciliano',
    firstName: 'Alex',
    title: 'Senior Attorney',
    photo: '/attorneys/alex-siciliano.jpg',
    slug: 'initial-consultation-with-alex',
    calLink: 'alex-siciliano/initial-consultation-with-alex',
    caseTypes: ['Estate Planning', 'Real Estate', 'Uncontested Probate', 'Guardianship'],
  },
  {
    key: 'attorney-arlo-harmon',
    name: 'Arlo Harmon',
    firstName: 'Arlo',
    title: 'Associate Attorney',
    photo: '/attorneys/arlo-harmon.jpg',
    slug: 'initial-consultation-with-arlo',
    calLink: 'arlo-harmon/initial-consultation-with-arlo',
    caseTypes: ['Estate Planning', 'Trust Administration', 'Real Estate', 'Uncontested Probate', 'Contested Probate'],
  },
];

export const isAttorneyKey = (v: unknown): v is AttorneyKey =>
  typeof v === 'string' && BOOKING_ATTORNEYS.some((a) => a.key === v);

export const attorneyByKey = (key: string): BookingAttorney | undefined =>
  BOOKING_ATTORNEYS.find((a) => a.key === key);

/** The embed's element id for an attorney's calendar. */
export const attorneyEmbedId = (a: BookingAttorney) => `my-lunacal-inline-${a.slug}`;

/**
 * What the consultation is about goes into the booking's notes as
 * "What it's about: <case type>", which the staff portal reads to file the lead
 * under the right matter type (the attorneys' Lunacal consultations don't ask it).
 */
export const TOPIC_NOTE_PREFIX = "What it's about:";
