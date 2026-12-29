'use client';

import { useCallback, useEffect, useState } from 'react';
import Script from 'next/script';
import Image from 'next/image';
import { ArrowLeft, Building2, ScrollText, Scale, Briefcase, Gavel, HeartHandshake, Store, Users, UserRound } from 'lucide-react';
import { InnerPageHero } from '@/components/layout/InnerPageHero';
import { trackFunnelEvent } from '@/lib/gtag';
import Link from 'next/link';
import { ONLINE_DISCOUNT_LINE } from '@/lib/online-signup';
import { ConsultTimePicker } from '@/components/booking/ConsultTimePicker';
import { BOOKING_ATTORNEYS, attorneyByKey, attorneyEmbedId, isAttorneyKey, type AttorneyKey } from '@/lib/booking-attorneys';

type CaseType =
  | 'estate-planning'
  | 'trust-administration'
  | 'real-estate'
  | 'uncontested-probate'
  | 'contested-probate'
  | 'guardianship'
  | 'small-business';

const TYPE_TO_EMBED: Record<CaseType, string> = {
  'estate-planning': 'my-lunacal-inline-initial-consultation',
  'trust-administration': 'my-lunacal-inline-initial-consultation-trust-administration',
  'real-estate': 'my-lunacal-inline-initial-consultation-real-estate',
  'uncontested-probate': 'my-lunacal-inline-initial-consultation-probate',
  'contested-probate': 'my-lunacal-inline-initial-consultation-contested-probate',
  'guardianship': 'my-lunacal-inline-initial-consultation-guardianship',
  'small-business': 'my-lunacal-inline-initial-consult-smallbusiness',
};

const isCaseType = (value: string | null): value is CaseType =>
  !!value && Object.prototype.hasOwnProperty.call(TYPE_TO_EMBED, value);

interface CaseOption {
  id: CaseType;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  subtitle: string;
  examples: string[];
  /** Client-facing team name. Never an attorney's name (Mary, Dec 9 2026). */
  bookWith: string;
  bookWithRole: string;
}

const CASE_OPTIONS: CaseOption[] = [
  {
    id: 'estate-planning',
    icon: ScrollText,
    label: 'Estate Planning',
    subtitle: 'Plan for your future and protect your loved ones',
    examples: [
      'Revocable Living Trusts',
      'Last Will & Testament',
      'Powers of Attorney',
      'Advance Directives',
      'Special Needs Planning',
    ],
    bookWith: 'our estate planning team',
    bookWithRole: 'Estate Planning Attorneys',
  },
  {
    id: 'trust-administration',
    icon: Briefcase,
    label: 'Trust Administration',
    subtitle: 'Guidance for trustees, and trust disputes handled out of court',
    examples: [
      'Trust Accounting & Review',
      'Distribution Guidance',
      'Beneficiary Communication',
      'Trustee Fiduciary Duties',
      'Trust Disputes: Demand Letters & Settlement (No Litigation)',
    ],
    bookWith: 'our trust administration team',
    bookWithRole: 'Trust Administration Attorneys',
  },
  {
    id: 'real-estate',
    icon: Building2,
    label: 'Real Estate',
    subtitle: 'Navigate property transactions with confidence',
    examples: [
      'Purchase & Sale Closings',
      'Contract Review',
      'Title Issues',
      'Real Estate Transactions',
    ],
    bookWith: 'our real estate team',
    bookWithRole: 'Real Estate Attorneys',
  },
  {
    id: 'uncontested-probate',
    icon: Scale,
    label: 'Uncontested Probate',
    subtitle: 'Guide your family through estate administration',
    examples: [
      'Estate Administration',
      'Court Proceedings',
      'Heir & Spousal Representation',
      'Asset Distribution',
    ],
    bookWith: 'our probate team',
    bookWithRole: 'Probate Attorneys',
  },
  {
    id: 'contested-probate',
    icon: Gavel,
    label: 'Contested Probate',
    subtitle: 'Will contests and estate disputes that end up before a judge',
    examples: [
      'Will Contests',
      'Undue Influence & Capacity',
      'Executor Removal',
      'Estate Litigation',
    ],
    bookWith: 'our contested probate team',
    bookWithRole: 'Estate Litigation Attorneys',
  },
  {
    id: 'guardianship',
    icon: HeartHandshake,
    label: 'Guardianship',
    subtitle: 'Adult or minor guardianship, contested or uncontested',
    examples: [
      'Adult Guardianship',
      'Minor Guardianship',
      'Guardian of the Person / Estate',
      'Annual Compliance',
    ],
    bookWith: 'our guardianship team',
    bookWithRole: 'Guardianship Attorneys',
  },
  {
    // Mary, Nov 24 2026: small business gets its own consultation.
    id: 'small-business',
    icon: Store,
    label: 'Small Business',
    subtitle: 'Start and protect your Illinois business',
    examples: [
      'Illinois LLC Formation',
      'Federal Trademark Registration',
      'Operating Agreements',
      'EIN Applications',
    ],
    bookWith: 'our small business team',
    bookWithRole: 'Small Business Attorneys',
  },
];

const LUNACAL_UI_THEME = `{"theme":"light","styles":{"branding":{}},"hideEventTypeDetails":false,"layout":"","cssVarsPerTheme":{"light":{"theme-border":"#E7E7EE","theme-background-primary":"#7033FF","theme-background-secondary":"#E2EBFF","theme-background-card":"#FFFFFF","theme-background-base":"#FFFFFF","theme-text-primary":"#FFFFFF","theme-text-secondary":"#1E69DC","theme-text-card":"#000000","theme-text-base":"#0B0D0E","theme-rounded-base":"20px","theme-rounded-calendar":" 24px","theme-rounded-timeslot":"100px","theme-rounded-day":"100px","theme-rounded-button":"100px","theme-shadow-calendar":"2px 2px 4px 0px #0000001A","theme-shadow-button":"1px 2px 2px 0px #0000001A","theme-shadow-timeslot":"0px 0px 0px 0px #000000","theme-font-family":"Inter"},"dark":{"theme-border":"#33353A","theme-background-primary":"#7033FF","theme-background-secondary":"#1E293B","theme-background-card":"#222327","theme-background-base":"#1A1B1E","theme-text-primary":"#FFFFFF","theme-text-secondary":"#1E69DC","theme-text-card":"#FFFFFF","theme-text-base":"#FFFFFF","theme-rounded-base":"20px","theme-rounded-calendar":" 24px","theme-rounded-timeslot":"100px","theme-rounded-day":"100px","theme-rounded-button":"100px","theme-shadow-calendar":"2px 2px 4px 0px #0000001A","theme-shadow-button":"1px 2px 2px 0px #0000001A","theme-shadow-timeslot":"0px 0px 0px 0px #000000","theme-font-family":"Inter"}},"displayedContent":{"image":true,"name":true,"designation":true,"description":true,"eventName":true,"highlightBar":false},"background":null,"stylePreset":null}`;

export default function BookConsultationPage() {
  const [selectedType, setSelectedType] = useState<CaseType | null>(null);
  // Mary, Dec 10 2026: book by case type (a team) OR with a specific attorney.
  const [path, setPath] = useState<'case' | 'attorney'>('case');
  const [selectedAttorney, setSelectedAttorney] = useState<AttorneyKey | null>(null);
  // The site's own time picker (Lunacal API), when switched on for the site.
  // Until we hear back, and whenever it can't load, Lunacal's calendar is used.
  const [ownPicker, setOwnPicker] = useState(false);
  useEffect(() => {
    let live = true;
    fetch('/api/booking/config', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (live && j?.enabled === true) setOwnPicker(true); })
      .catch(() => {});
    return () => { live = false; };
  }, []);
  const useEmbed = useCallback(() => setOwnPicker(false), []);

  // A page can open the booking page on one consultation: /book-consultation/?type=small-business
  // or with one attorney: /book-consultation/?attorney=attorney-arlo-harmon (or ?with=attorney)
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get('type');
    const params = new URLSearchParams(window.location.search);
    const attorney = params.get('attorney');
    if (isCaseType(type)) setSelectedType(type);
    else if (isAttorneyKey(attorney)) { setPath('attorney'); setSelectedAttorney(attorney); }
    else if (params.get('with') === 'attorney') setPath('attorney');
  }, []);

  const selectedOption = CASE_OPTIONS.find((o) => o.id === selectedType);
  const attorney = selectedAttorney ? attorneyByKey(selectedAttorney) : undefined;
  const chosen = Boolean(selectedType || attorney);
  const activeEmbedId = selectedType ? TYPE_TO_EMBED[selectedType] : attorney ? attorneyEmbedId(attorney) : null;

  const selectCaseType = (caseType: CaseType) => {
    setSelectedAttorney(null);
    setSelectedType(caseType);
    trackFunnelEvent('consultation_type_selected', { case_type: caseType });
  };
  const selectAttorney = (key: AttorneyKey) => {
    setSelectedType(null);
    setSelectedAttorney(key);
    trackFunnelEvent('consultation_type_selected', { case_type: key });
  };
  const startOver = () => { setSelectedType(null); setSelectedAttorney(null); };

  // Lunacal sizes its own inline iframe to the exact height of whatever step is
  // showing (calendar, attendee details, confirm/book) and re-sizes it as the
  // user advances — including the taller stacked layout on mobile. So the active
  // container is set to height:auto + overflow:visible: it always grows to match
  // the iframe exactly, meaning the entire booking flow is visible with no inner
  // scrollbar; the page scrolls instead. Inactive containers collapse to 0 so
  // they stay preloaded in the background but hidden. (Previously these were a
  // fixed 700px with overflow:scroll, which clipped the taller steps and forced
  // users to scroll inside the iframe to reach the booking button.)
  const embedHeight = (id: string) => (activeEmbedId === id ? 'auto' : '0px');
  const embedOverflow = (id: string) => (activeEmbedId === id ? 'visible' : 'hidden');

  return (
    <>
      <main>
        {/* Hero Section */}
        <InnerPageHero title="Book a Consultation" subtitle="Free initial consultations · Flat-fee pricing · All of Illinois" />

        {/* Step 1: Case Type Selector */}
        <section className={`bg-white py-12 lg:py-16 ${chosen ? 'hidden' : 'block'}`}>
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-[#33414E] mb-3">
                {path === 'case' ? 'What type of legal help do you need?' : 'Who would you like to meet with?'}
              </h2>
              <p className="text-lg text-gray-500">
                {path === 'case'
                  ? 'Select your case type to be matched with the right attorney.'
                  : 'Pick an attorney to see their open times.'}
              </p>
              <div className="mt-6 inline-flex rounded-full border-2 border-gray-100 bg-[#F4F8FC] p-1" role="group" aria-label="How would you like to book?">
                <button
                  type="button"
                  aria-pressed={path === 'case'}
                  onClick={() => setPath('case')}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${path === 'case' ? 'bg-[#33414E] text-white' : 'text-[#33414E] hover:bg-white'}`}
                >
                  <Users className="h-4 w-4" /> By case type
                </button>
                <button
                  type="button"
                  aria-pressed={path === 'attorney'}
                  onClick={() => setPath('attorney')}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${path === 'attorney' ? 'bg-[#33414E] text-white' : 'text-[#33414E] hover:bg-white'}`}
                >
                  <UserRound className="h-4 w-4" /> With a specific attorney
                </button>
              </div>
              {ONLINE_DISCOUNT_LINE && (
                <p className="mt-5 inline-block rounded-2xl bg-[#E3F2E7] px-4 py-2.5 text-sm font-semibold text-[#2F6B3F]">
                  Already know what you need?{' '}
                  <Link href="/select-service/" className="font-bold underline underline-offset-4">Start online instead and save 10%</Link>
                  {' '}(deeds excluded).
                </p>
              )}
            </div>

            {path === 'attorney' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" data-testid="attorney-options">
                {BOOKING_ATTORNEYS.map((a) => (
                  <button
                    key={a.key}
                    onClick={() => selectAttorney(a.key)}
                    className="text-left bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-[#547298] hover:shadow-lg transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-[#33414E]/10">
                        <Image src={a.photo} alt={a.name} fill sizes="80px" className="object-cover" style={{ objectPosition: a.photoPosition ?? '50% 20%' }} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl font-bold text-[#33414E]">{a.name}</h3>
                        <p className="text-sm font-semibold text-[#4A708B]">{a.title}</p>
                        <p className="mt-1 text-sm text-gray-500">{a.caseTypes.length === 7 ? 'All of our case types' : a.caseTypes.join(' · ')}</p>
                        {a.note && <p className="mt-0.5 text-xs font-semibold text-[#4A708B]">{a.note}</p>}
                      </div>
                    </div>
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-sm text-[#4A708B] font-semibold">Book with {a.firstName}</span>
                      <span className="text-[#4A708B] text-sm font-bold group-hover:translate-x-1 transition-transform duration-200 inline-block">
                        Select →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${path === 'case' ? '' : 'hidden'}`}>
              {CASE_OPTIONS.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    onClick={() => selectCaseType(option.id)}
                    className="text-left bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-[#547298] hover:shadow-lg transition-all duration-200 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#33414E]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#33414E] transition-colors duration-200">
                        <Icon className="w-6 h-6 text-[#33414E] group-hover:text-white transition-colors duration-200" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-[#33414E] mb-1">{option.label}</h3>
                        <p className="text-gray-500 text-sm mb-3">{option.subtitle}</p>
                        <ul className="space-y-1">
                          {option.examples.map((ex) => (
                            <li key={ex} className="text-xs text-gray-400 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#4A708B] flex-shrink-0" />
                              {ex}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-sm text-[#4A708B] font-semibold">
                        Book with {option.bookWith}
                      </span>
                      <span className="text-[#4A708B] text-sm font-bold group-hover:translate-x-1 transition-transform duration-200 inline-block">
                        Select →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="text-center text-sm text-gray-400 mt-8">
              All consultations are free · No obligation · 100% confidential
            </p>
          </div>
        </section>

        {/* Step 2: Attorney context + back button */}
        <section className={`bg-white pt-8 ${chosen ? 'block' : 'hidden'}`}>
          <div className="container mx-auto px-4 max-w-6xl">
            <button
              onClick={startOver}
              className="inline-flex items-center gap-2 text-[#4A708B] hover:text-[#33414E] font-semibold mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {attorney ? 'Change attorney' : 'Change case type'}
            </button>

            {attorney && (
              <div className="bg-[#33414E] rounded-xl p-5 mb-8 text-white flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl bg-white/20">
                  <Image src={attorney.photo} alt={attorney.name} fill sizes="56px" className="object-cover" style={{ objectPosition: attorney.photoPosition ?? '50% 20%' }} />
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-1">
                    Initial Consultation
                  </p>
                  <p className="text-xl font-bold">You&apos;ll be meeting with {attorney.name}</p>
                  <p className="text-white/80 text-sm mt-0.5">{attorney.title}</p>
                </div>
                <div className="flex-shrink-0 bg-white/20 rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap self-start sm:self-auto">
                  Free Consultation
                </div>
              </div>
            )}

            {selectedOption && (
              <div className="bg-[#33414E] rounded-xl p-5 mb-8 text-white flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <div className="flex-1">
                  <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-1">
                    {selectedOption.label} Consultation
                  </p>
                  <p className="text-xl font-bold">
                    You&apos;ll be meeting with {selectedOption.bookWith}
                  </p>
                  <p className="text-white/80 text-sm mt-0.5">{selectedOption.bookWithRole}</p>
                </div>
                <div className="flex-shrink-0 bg-white/20 rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap self-start sm:self-auto">
                  Free Consultation
                </div>
              </div>
            )}
            {(selectedOption || attorney) && (
              <div className="mb-8 grid gap-4 rounded-xl border border-[#DCE5ED] bg-[#F4F8FC] p-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-[#33414E]">Choose a time that works for you</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">Available appointment times are shown live in the calendar below. Consultations are by video or phone.</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#33414E]">Helpful to have ready</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">A short summary, names of the people involved, any deadlines or court dates, and relevant documents you already have.</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {ownPicker && attorney && (
          <div className="bg-white pb-16">
            <div className="container mx-auto px-4 max-w-6xl">
              <ConsultTimePicker
                caseType={attorney.key}
                consultLabel={`Consultation with ${attorney.name}`}
                askHeardAbout={false}
                topics={attorney.caseTypes}
                onUnavailable={useEmbed}
              />
            </div>
          </div>
        )}

        {ownPicker && selectedType && selectedOption && (
          <div className="bg-white pb-16">
            <div className="container mx-auto px-4 max-w-6xl">
              <ConsultTimePicker
                caseType={selectedType}
                consultLabel={`${selectedOption.label} Consultation`}
                askHeardAbout={selectedType === 'estate-planning'}
                onUnavailable={useEmbed}
              />
            </div>
          </div>
        )}

        {/* Calendar embeds — always in DOM so Lunacal preloads in background */}
        <div className={`bg-white pb-16 ${ownPicker ? 'hidden' : ''}`}>
          <div className="container mx-auto px-4 max-w-6xl">
            <div
              id="my-lunacal-inline-initial-consultation"
              style={{
                width: '100%',
                height: embedHeight('my-lunacal-inline-initial-consultation'),
                overflow: embedOverflow('my-lunacal-inline-initial-consultation'),
              }}
            />
            <div
              id="my-lunacal-inline-initial-consultation-trust-administration"
              style={{
                width: '100%',
                height: embedHeight('my-lunacal-inline-initial-consultation-trust-administration'),
                overflow: embedOverflow('my-lunacal-inline-initial-consultation-trust-administration'),
              }}
            />
            <div
              id="my-lunacal-inline-initial-consultation-real-estate"
              style={{
                width: '100%',
                height: embedHeight('my-lunacal-inline-initial-consultation-real-estate'),
                overflow: embedOverflow('my-lunacal-inline-initial-consultation-real-estate'),
              }}
            />
            <div
              id="my-lunacal-inline-initial-consultation-probate"
              style={{
                width: '100%',
                height: embedHeight('my-lunacal-inline-initial-consultation-probate'),
                overflow: embedOverflow('my-lunacal-inline-initial-consultation-probate'),
              }}
            />
            <div
              id="my-lunacal-inline-initial-consultation-contested-probate"
              style={{
                width: '100%',
                height: embedHeight('my-lunacal-inline-initial-consultation-contested-probate'),
                overflow: embedOverflow('my-lunacal-inline-initial-consultation-contested-probate'),
              }}
            />
            <div
              id="my-lunacal-inline-initial-consultation-guardianship"
              style={{
                width: '100%',
                height: embedHeight('my-lunacal-inline-initial-consultation-guardianship'),
                overflow: embedOverflow('my-lunacal-inline-initial-consultation-guardianship'),
              }}
            />
            <div
              id="my-lunacal-inline-initial-consult-smallbusiness"
              style={{
                width: '100%',
                height: embedHeight('my-lunacal-inline-initial-consult-smallbusiness'),
                overflow: embedOverflow('my-lunacal-inline-initial-consult-smallbusiness'),
              }}
            />
            {BOOKING_ATTORNEYS.map((a) => (
              <div
                key={a.key}
                id={attorneyEmbedId(a)}
                style={{ width: '100%', height: embedHeight(attorneyEmbedId(a)), overflow: embedOverflow(attorneyEmbedId(a)) }}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Single Lunacal script block initializing all team-event embeds */}
      <Script id="lunacal-all-embeds" strategy="lazyOnload">
        {`
          (function(L,U,N){let p=(a,ar)=>a.q.push(ar),d=L.document;L.Lunacal=L.Lunacal||function(){let lun=L.Lunacal,ar=arguments;if(!lun.loaded){lun.ns={};lun.q=lun.q||[];d.head.appendChild(d.createElement("script")).src=U;lun.loaded=!0}if(ar[0]===N){const api=function(){p(api,arguments)};const ns=ar[1];api.q=api.q||[];if(typeof ns==="string"){lun.ns[ns]=lun.ns[ns]||api;p(lun.ns[ns],ar);p(lun,["initNamespace",ns])}else p(lun,ar);return}p(lun,ar)};if(!L.Cal)L.Cal=L.Lunacal})(window,"https://app.lunacal.ai/embed/embed.js","init");

          Lunacal.config = Lunacal.config || {};
          Lunacal.config.forwardQueryParams = true;

          // ── Estate Planning ──
          Lunacal("init","initial-consultation",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["initial-consultation"]("inline", {
            elementOrSelector:"#my-lunacal-inline-initial-consultation",
            config: {"layout":""},
            calLink: "team/illinois-estate-law/initial-consultation",
          });
          Lunacal.ns["initial-consultation"]("preload", { calLink: "team/illinois-estate-law/initial-consultation", type: "inline", options: { prerenderIframe: true } });
          Lunacal.ns["initial-consultation"]("ui", ${LUNACAL_UI_THEME});

          // ── Trust Administration (team event) ──
          Lunacal("init","initial-consultation-trust-administration",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["initial-consultation-trust-administration"]("inline", {
            elementOrSelector:"#my-lunacal-inline-initial-consultation-trust-administration",
            config: {"layout":""},
            calLink: "team/illinois-estate-law/initial-consultation-trust-administration",
          });
          Lunacal.ns["initial-consultation-trust-administration"]("preload", { calLink: "team/illinois-estate-law/initial-consultation-trust-administration", type: "inline", options: { prerenderIframe: true } });
          Lunacal.ns["initial-consultation-trust-administration"]("ui", ${LUNACAL_UI_THEME});

          // ── Real Estate (team event: Initial Consultation - Real Estate) ──
          Lunacal("init","initial-consultation-real-estate",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["initial-consultation-real-estate"]("inline", {
            elementOrSelector:"#my-lunacal-inline-initial-consultation-real-estate",
            config: {"layout":""},
            calLink: "team/illinois-estate-law/initial-consultation-real-estate",
          });
          Lunacal.ns["initial-consultation-real-estate"]("preload", { calLink: "team/illinois-estate-law/initial-consultation-real-estate", type: "inline", options: { prerenderIframe: true } });
          Lunacal.ns["initial-consultation-real-estate"]("ui", ${LUNACAL_UI_THEME});

          // ── Probate ──
          Lunacal("init","initial-consultation-probate",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["initial-consultation-probate"]("inline", {
            elementOrSelector:"#my-lunacal-inline-initial-consultation-probate",
            config: {"layout":""},
            calLink: "team/illinois-estate-law/initial-consultation-probate",
          });
          Lunacal.ns["initial-consultation-probate"]("preload", { calLink: "team/illinois-estate-law/initial-consultation-probate", type: "inline", options: { prerenderIframe: true } });
          Lunacal.ns["initial-consultation-probate"]("ui", ${LUNACAL_UI_THEME});

          // ── Contested Probate (confirmed link) ──
          Lunacal("init","initial-consultation-contested-probate",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["initial-consultation-contested-probate"]("inline", {
            elementOrSelector:"#my-lunacal-inline-initial-consultation-contested-probate",
            config: {"layout":""},
            calLink: "team/illinois-estate-law/initial-consultation-contested-probate",
          });
          Lunacal.ns["initial-consultation-contested-probate"]("preload", { calLink: "team/illinois-estate-law/initial-consultation-contested-probate", type: "inline", options: { prerenderIframe: true } });
          Lunacal.ns["initial-consultation-contested-probate"]("ui", ${LUNACAL_UI_THEME});

          // ── Guardianship (confirmed link) ──
          Lunacal("init","initial-consultation-guardianship",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["initial-consultation-guardianship"]("inline", {
            elementOrSelector:"#my-lunacal-inline-initial-consultation-guardianship",
            config: {"layout":""},
            calLink: "team/illinois-estate-law/initial-consultation-guardianship",
          });
          Lunacal.ns["initial-consultation-guardianship"]("preload", { calLink: "team/illinois-estate-law/initial-consultation-guardianship", type: "inline", options: { prerenderIframe: true } });
          Lunacal.ns["initial-consultation-guardianship"]("ui", ${LUNACAL_UI_THEME});

          // ── Small Business (team event: Initial Consultation - Small Business) ──
          Lunacal("init","initial-consult-smallbusiness",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["initial-consult-smallbusiness"]("inline", {
            elementOrSelector:"#my-lunacal-inline-initial-consult-smallbusiness",
            config: {"layout":""},
            calLink: "team/illinois-estate-law/initial-consult-smallbusiness",
          });
          Lunacal.ns["initial-consult-smallbusiness"]("preload", { calLink: "team/illinois-estate-law/initial-consult-smallbusiness", type: "inline", options: { prerenderIframe: true } });
          Lunacal.ns["initial-consult-smallbusiness"]("ui", ${LUNACAL_UI_THEME});

          // ── Each attorney's own consultation (Dec 10 2026). Not preloaded. ──
          ${BOOKING_ATTORNEYS.map((a) => `
          Lunacal("init","${a.slug}",{origin:"https://app.lunacal.ai"});
          Lunacal.ns["${a.slug}"]("inline", {
            elementOrSelector:"#${attorneyEmbedId(a)}",
            config: {"layout":""},
            calLink: "${a.calLink}",
          });
          Lunacal.ns["${a.slug}"]("ui", ${LUNACAL_UI_THEME});`).join('\n')}
        `}
      </Script>
    </>
  );
}
