import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpenCheck, Check, HandHelping, Handshake, MapPin, PackageCheck } from 'lucide-react'
import { InnerPageHero } from '@/components/layout/InnerPageHero'
import {
  DocumentReviewPicture, MessagePicture, PortalHomePicture, PortalStepsPicture, PricesPicture, TextMessagesPicture,
} from '@/components/why/Pictures'
import { GUARDIANSHIP_FLAT, GUARDIANSHIP_RETAINER, PROBATE, usd } from '@/lib/pricing'
import { ONLINE_VS_CONSULT_LINE } from '@/lib/online-signup'
import { BRANDED_TEXTS_LIVE, TEXT_UPDATES_SMALL_PRINT, TEXT_UPDATES_URL, TEXTS_COPY } from '@/lib/text-updates'

/*
 * Attorney advertising. Illinois Rules 7.1 and 7.4: every claim here must be
 * true of the firm today, with no comparison to other firms and no "expert",
 * "specialist", "certified" or similar word. test/why-different.test.tsx checks.
 */
const TITLE = "Why We're Different | Illinois Estate Law"
const DESCRIPTION =
  'See your case online, read your documents before you sign, get text updates, and know the price up front. How Illinois Estate Law works with clients across Illinois.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.illinoisestatelaw.com/why-we-re-different/',
    siteName: 'Illinois Estate Law',
    locale: 'en_US',
    type: 'article',
  },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.illinoisestatelaw.com/why-we-re-different/' },
}

const JUMP_LINKS = [
  { href: '#client-portal', label: 'Client portal' },
  { href: '#your-documents', label: 'Your documents' },
  { href: '#text-updates', label: 'Text updates' },
  { href: '#your-team', label: 'Your team' },
  { href: '#clear-prices', label: 'Clear prices' },
  { href: '#from-home', label: 'From home' },
]

const ATTORNEYS = [
  { name: 'Mary Liberty', photo: 'https://i.imgur.com/6wIB2nu.jpeg' },
  { name: 'Yassmin Koudmani', photo: 'https://i.imgur.com/awwM5UZ.jpeg' },
  { name: 'Alex Siciliano', photo: '/attorneys/alex-siciliano.jpg' },
  { name: 'Arlo Harmon', photo: '/attorneys/arlo-harmon.jpg' },
]

const MORE = [
  {
    icon: Handshake,
    title: 'We can step into a probate that has already started',
    body: `If an estate is already open and you need a new attorney, our Partial Probate service takes it from where it is, for a flat ${usd(PROBATE.partialProbate)}.`,
    href: '/chicago-probate-lawyer/',
    link: 'See probate services',
  },
  {
    icon: PackageCheck,
    title: 'A finished plan you can hold',
    body: 'Estate planning packages come with a printed portfolio by mail and digital copies, so your family knows where to look.',
    href: '/compare-packages/',
    link: 'Compare packages',
  },
  {
    icon: BookOpenCheck,
    title: 'A guide for moving assets into your trust',
    body: 'With a trust package, you get a guide written for your plan that shows what to move and how. You complete the transfers and track them in your portal.',
    href: '/chicago-revocable-trusts-lawyer/',
    link: 'About trusts',
  },
  {
    icon: HandHelping,
    title: 'In-person meetings for current clients',
    body: 'We work online, and current clients can also meet with us in person, by appointment, at locations across Illinois.',
    href: '/locations/',
    link: 'See locations',
  },
  {
    icon: MapPin,
    title: 'Clients in all 102 Illinois counties',
    body: 'Chicago, Springfield, Peoria or a small town in between: you can work with us from wherever you live in Illinois.',
    href: '/areas-we-serve/',
    link: 'Areas we serve',
  },
]

const H2 = '[text-wrap:balance] text-2xl font-extrabold leading-tight text-[#33414E] sm:text-3xl lg:text-[2.1rem]'
const BODY = 'mt-4 text-base leading-relaxed text-slate-700 sm:text-lg'

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-relaxed text-slate-700">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#547298] text-white"><Check className="h-3 w-3" aria-hidden="true" /></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  const className = 'mt-6 inline-flex min-h-[44px] items-center gap-2 font-bold text-[#547298] hover:text-[#33414E]'
  const arrow = <ArrowRight className="h-4 w-4" aria-hidden="true" />
  return href.startsWith('http')
    ? <a href={href} className={className}>{children} {arrow}</a>
    : <Link href={href} className={className}>{children} {arrow}</Link>
}

/** Words on one side, a picture on the other; on a phone the words come first. */
function Feature({ id, title, tinted = false, flip = false, picture, children }: {
  id: string; title: string; tinted?: boolean; flip?: boolean; picture: ReactNode; children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-14 lg:scroll-mt-28 lg:py-20 ${tinted ? 'bg-[#F4F8FC]' : 'bg-white'}`}>
      <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 xl:px-0">
        <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>
          <h2 id={`${id}-title`} className={H2}>{title}</h2>
          {children}
        </div>
        <div className="min-w-0">{picture}</div>
      </div>
    </section>
  )
}

function ExampleNote() {
  return <p className="mt-5 text-center text-sm text-slate-600">Example with made-up names and dates.</p>
}

export default function WhyWereDifferentPage() {
  return (
    <>
      <InnerPageHero title="Why We're Different" subtitle="You can see your case, reach your team, and know the price before we start." />

      <div className="border-b border-[#DCE5ED] bg-white">
        <div className="mx-auto max-w-[1140px] px-5 py-8 xl:px-0">
          <p className="max-w-3xl text-lg leading-relaxed text-slate-700">
            Hiring a lawyer should not mean wondering what is happening. Here is how we keep you informed, from your first question to the last step.
          </p>
          <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-2.5">
            {JUMP_LINKS.map(({ href, label }) => (
              <a key={href} href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9CADB] bg-white px-4 text-sm font-semibold text-[#33414E] hover:border-[#547298] hover:bg-[#F4F8FC]">{label}</a>
            ))}
          </nav>
        </div>
      </div>

      <Feature
        id="client-portal"
        title="See where your case stands, any time"
        picture={
          <>
            <div className="grid items-center gap-8 sm:grid-cols-[1.2fr_1fr] sm:gap-5 lg:grid-cols-1 xl:grid-cols-[1.2fr_1fr]">
              <PortalHomePicture />
              {/* Too narrow for two pictures side by side between 1024 and 1280. */}
              <div className="lg:hidden xl:block"><PortalStepsPicture /></div>
            </div>
            <ExampleNote />
          </>
        }
      >
        <p className={BODY}>
          Your client portal shows your case in plain words. Open it on your phone or computer, day or night, without calling to ask for an update.
        </p>
        <Points items={[
          'Which step your case is on, and which steps come next',
          'Whether anything is needed from you right now',
          'Your dates, documents, messages and bills in one place',
        ]} />
        <MoreLink href="/client-portal/">Look inside the client portal</MoreLink>
      </Feature>

      <Feature
        id="your-documents"
        title="Read your estate plan before you sign it"
        tinted
        flip
        picture={<><DocumentReviewPicture /><ExampleNote /></>}
      >
        <p className={BODY}>
          We share your draft estate planning documents in your portal. Take your time, read them at home, and tell us what you would like changed.
        </p>
        <Points items={[
          'Highlight a line and leave a comment on it',
          'Ask a question or request a change, and your attorney is notified',
          'Approve each document when it says what you want',
        ]} />
        <MoreLink href="/estate-planning/">About estate planning</MoreLink>
      </Feature>

      <Feature
        id="text-updates"
        title={TEXTS_COPY.title}
        picture={<><TextMessagesPicture branded={BRANDED_TEXTS_LIVE} /><ExampleNote /></>}
      >
        <p className={BODY}>{TEXTS_COPY.body}</p>
        <Points items={[
          'Texts can cover appointments, court dates, case updates, and documents that need you',
          'Reply with a question, and it goes to our team',
          TEXTS_COPY.point,
        ]} />
        <MoreLink href={TEXT_UPDATES_URL}>Sign up for text updates</MoreLink>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          For clients of the firm. {TEXT_UPDATES_SMALL_PRINT} See our{' '}
          <Link href="/terms-of-service/" className="underline">Terms of Service</Link> and{' '}
          <Link href="/privacy-policy/" className="underline">Privacy Policy</Link>.
        </p>
      </Feature>

      <Feature
        id="your-team"
        title="Your attorney stays with you the whole way"
        tinted
        flip
        picture={<><MessagePicture /><ExampleNote /></>}
      >
        <p className={BODY}>
          Every case has its own attorney. If you start online, an attorney still works with you on your plan, answers your questions and goes over your documents.
        </p>
        <Points items={[
          'Choose who gets your message: your attorney, the paralegals, or one person by name',
          'Book a call with your team from the portal',
          'In a probate case, we prepare the filings and handle the court hearings',
        ]} />
        <ul className="mt-7 grid max-w-md grid-cols-4 gap-3" aria-label="Our attorneys">
          {ATTORNEYS.map(({ name, photo }) => (
            <li key={name} className="text-center">
              <Image src={photo} alt={`${name}, attorney`} width={160} height={160} className="aspect-square w-full rounded-2xl bg-[#DCE5ED] object-cover object-top" />
              <span className="mt-2 block text-sm font-semibold leading-tight text-[#33414E]">{name}</span>
            </li>
          ))}
        </ul>
        <MoreLink href="/about/">Meet our attorneys and staff</MoreLink>
      </Feature>

      <Feature
        id="clear-prices"
        title="Know the price before you hire us"
        picture={<PricesPicture />}
      >
        <p className={BODY}>
          Our prices are on our website, not behind a phone call. Most of our services have one flat legal fee, and you get the price and what it covers in writing before we start.
        </p>
        <Points items={[
          'Standard Probate includes court filing and publication fees, from opening the estate to closing it',
          'Calls and messages about the work we agreed on are part of the flat fee',
          'Payment plans are available, and you see any plan fee before you agree to it',
        ]} />
        <MoreLink href="/services-pricing/">See all services and prices</MoreLink>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Some work is priced differently. An uncontested guardianship is {usd(GUARDIANSHIP_FLAT.adultUncontested)}, and a contested one is billed by the hour from a {usd(GUARDIANSHIP_RETAINER.contested)} retainer. Estate litigation is quoted after a consultation. A surety bond, if the court requires one, is separate.
        </p>
      </Feature>

      <section id="from-home" aria-labelledby="from-home-title" className="scroll-mt-24 bg-[#33414E] py-14 text-white lg:scroll-mt-28 lg:py-20">
        <div className="mx-auto max-w-[1140px] px-5 xl:px-0">
          <h2 id="from-home-title" className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.1rem]">Do it all from home</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">From the first question to signing your plan, you do not have to visit an office.</p>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Ask at any hour', body: 'The AI assistant on our website answers general questions and can book your consultation, even at night. It does not give legal advice.' },
              { title: 'Start your way', body: `Choose your service online, or book a free consultation first. ${ONLINE_VS_CONSULT_LINE}`.trim() },
              { title: 'Sign and notarize online', body: 'When your estate plan is ready, you can sign your documents and have them notarized in one online session.' },
            ].map(({ title, body }, i) => (
              <li key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7E9CC0] font-extrabold text-[#1F2A33]">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/85">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="more-title" className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1140px] px-5 xl:px-0">
          <h2 id="more-title" className={H2}>More ways we help</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {MORE.map(({ icon: Icon, title, body, href, link }, i) => (
              <div key={title} className={`flex flex-col rounded-2xl border border-[#DCE5ED] bg-[#F9FBFD] p-6 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === MORE.length - 1 ? 'sm:col-span-2' : ''}`}>
                <Icon className="h-7 w-7 text-[#547298]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#33414E]">{title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-slate-700">{body}</p>
                <Link href={href} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-bold text-[#547298] hover:text-[#33414E]">{link} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="choose-title" className="bg-[#F4F8FC] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-5 md:grid-cols-[260px_1fr] lg:gap-16 xl:px-0">
          <figure className="mx-auto w-full max-w-[260px]">
            <Image src="https://i.imgur.com/eXHYjog.png" alt="Mary Liberty" width={400} height={600} className="h-auto w-full rounded-2xl object-cover shadow-lg" />
            <figcaption className="mt-3 text-center font-medium text-slate-700">Mary Liberty, Owner &amp; Lead Attorney</figcaption>
          </figure>
          <div>
            <h2 id="choose-title" className={H2}>Why Choose Illinois Estate Law?</h2>
            <p className={BODY}>
              Because you should always know what is happening, what it costs, and who to ask. We help with estate planning, probate, guardianship, trust administration, deeds and home closings across Illinois.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/book-consultation/" className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#33414E] px-7 py-3 font-bold text-white hover:bg-[#232D36]">Book a free consultation</Link>
              <Link href="/get-started/" className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[#7E9CC0] bg-white px-7 py-3 font-bold text-[#33414E] hover:border-[#547298]">Get started online</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
