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
  /** What they mostly handle, in a few words (from the About page). */
  focus: string;
  photo: string;
  photoPosition?: string;
  /** The Lunacal event's slug. */
  slug: string;
  /** The attorney's own booking page on Lunacal (username/slug). */
  calLink: string;
}

export const BOOKING_ATTORNEYS: BookingAttorney[] = [
  {
    key: 'attorney-mary-liberty',
    name: 'Mary Liberty',
    firstName: 'Mary',
    title: 'Founding Attorney & Owner',
    focus: 'Estate planning and probate',
    photo: 'https://i.imgur.com/6wIB2nu.jpeg',
    slug: 'initial-consultation-with-mary-liberty',
    calLink: 'illinoisestatelaw/initial-consultation-with-mary-liberty',
  },
  {
    key: 'attorney-yassmin-koudmani',
    name: 'Yassmin Koudmani',
    firstName: 'Yassmin',
    title: 'Senior Attorney',
    focus: 'Estate planning and real estate · Fluent in Arabic',
    photo: 'https://i.imgur.com/awwM5UZ.jpeg',
    slug: 'initial-consultation-with-yassmin',
    calLink: 'yassmin/initial-consultation-with-yassmin',
  },
  {
    key: 'attorney-alex-siciliano',
    name: 'Alex Siciliano',
    firstName: 'Alex',
    title: 'Senior Attorney',
    focus: 'Probate, guardianship, estate planning and real estate',
    photo: '/attorneys/alex-siciliano.jpg',
    slug: 'initial-consultation-with-alex',
    calLink: 'alex-siciliano/initial-consultation-with-alex',
  },
  {
    key: 'attorney-arlo-harmon',
    name: 'Arlo Harmon',
    firstName: 'Arlo',
    title: 'Associate Attorney',
    focus: 'Trusts, estates and probate',
    photo: '/attorneys/arlo-harmon.jpg',
    slug: 'initial-consultation-with-arlo',
    calLink: 'arlo-harmon/initial-consultation-with-arlo',
  },
];

export const isAttorneyKey = (v: unknown): v is AttorneyKey =>
  typeof v === 'string' && BOOKING_ATTORNEYS.some((a) => a.key === v);

export const attorneyByKey = (key: string): BookingAttorney | undefined =>
  BOOKING_ATTORNEYS.find((a) => a.key === key);

/** The embed's element id for an attorney's calendar. */
export const attorneyEmbedId = (a: BookingAttorney) => `my-lunacal-inline-${a.slug}`;

/**
 * What the visitor can say the consultation is about, when they book with an
 * attorney (the attorneys' consultations don't ask it themselves). It goes into
 * the booking's notes as "What it's about: <topic>", which the staff portal reads
 * to file the lead under the right matter type.
 */
export const ATTORNEY_TOPICS = [
  'Estate Planning',
  'Trust Administration',
  'Real Estate',
  'Probate',
  'Contested Probate',
  'Guardianship',
  'Small Business',
  'Not sure yet',
] as const;

export const TOPIC_NOTE_PREFIX = "What it's about:";
