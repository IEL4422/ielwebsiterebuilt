import type { ReactNode } from 'react';
import {
  Bell, CalendarDays, Check, CircleCheck, FileText, Highlighter, LayoutDashboard,
  MessageSquare, MoreHorizontal, Pencil, Sparkles,
} from 'lucide-react';
import { ESTATE_PLANNING, PROBATE, usd } from '@/lib/pricing';

/**
 * Pictures for the Why We're Different page. They are drawn in code from the
 * client portal's own screens (Home, All your steps, document review, New
 * message), so they stay sharp on any screen and hold no client information:
 * every name, date and case here is made up.
 */

const SCREEN_FONT = { fontFamily: "Inter, 'Plus Jakarta Sans', system-ui, sans-serif" };

/** One picture: described once for screen readers, its fake controls hidden from them. */
function Picture({ label, name, className = '', children }: { label: string; name: string; className?: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} data-picture={name} className={`mx-auto w-full ${className}`}>
      <div aria-hidden="true" className="select-none text-left" style={SCREEN_FONT}>{children}</div>
    </div>
  );
}

function Phone({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className="rounded-[2.4rem] bg-[#1C252D] p-2.5 shadow-[0_24px_60px_rgba(35,45,54,0.28)]">
      <div className={`overflow-hidden rounded-[1.9rem] ${dark ? 'bg-black' : 'bg-[#E4E9F3]'}`}>{children}</div>
    </div>
  );
}

const TABS = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Documents', icon: FileText },
  { label: 'Messages', icon: MessageSquare },
  { label: 'Dates', icon: CalendarDays },
  { label: 'More', icon: MoreHorizontal },
];

function PortalScreen({ tab, children }: { tab: string; children: ReactNode }) {
  return (
    <Phone>
      <div className="flex items-center justify-between border-b border-[#D3DAE8] bg-[#EEF1F8] px-3 py-3 text-[#34508A]">
        <span className="flex flex-1 items-center gap-1 text-[11px] font-medium"><Sparkles className="h-3.5 w-3.5" />Ask</span>
        <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.03em]">Illinois Estate Law</span>
        <span className="flex flex-1 justify-end"><Bell className="h-4 w-4" /></span>
      </div>
      <div className="space-y-3 p-3.5 text-[#1F2430]">{children}</div>
      <div className="flex border-t border-[#D3DAE8] bg-[#EEF1F8] pb-1">
        {TABS.map(({ label, icon: Icon }) => (
          <span key={label} className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[9px] tracking-tight ${label === tab ? 'font-semibold text-[#22386A]' : 'text-[#3B5487]'}`}>
            <Icon className="h-4 w-4" />{label}
          </span>
        ))}
      </div>
    </Phone>
  );
}

const CARD = 'rounded-2xl border border-slate-200 bg-white p-4 shadow-sm';
const EYEBROW = 'text-[10px] font-semibold uppercase tracking-widest text-[#3A5793]';

export function PortalHomePicture() {
  return (
    <Picture name="portal-home" className="max-w-[310px]"
      label="Example of the client portal on a phone. It shows that nothing is needed from the client right now, that the case is on step 3 of 6, The court has opened the estate, and the next court date.">
      <PortalScreen tab="Home">
        <p className="text-lg font-semibold leading-tight text-[#2C4372]">Estate of Helen Sample</p>
        <div className={CARD}>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500"><CircleCheck className="h-3.5 w-3.5 text-green-700" />Next step</p>
          <p className="mt-1 text-[15px] font-semibold leading-snug text-[#2C4372]">Nothing needed from you right now</p>
        </div>
        <div className={CARD}>
          <p className={EYEBROW}>Step 3 of 6</p>
          <p className="mt-1 text-[15px] font-semibold leading-snug text-[#2C4372]">The court has opened the estate</p>
          <div className="mt-3 flex gap-1">
            {[1, 2, 3, 4, 5, 6].map((n) => <span key={n} className={`h-2 flex-1 rounded-full ${n <= 3 ? 'bg-[#2C4372]' : 'bg-slate-200'}`} />)}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-700">We send the notices the court requires and get you the court orders.</p>
        </div>
        <div className={CARD}>
          <p className="text-[15px] font-semibold text-[#2C4372]">Next date</p>
          <p className="mt-1 text-xs text-slate-700">Status hearing</p>
          <p className="text-xs text-slate-600">March 9 at 9:30 AM</p>
        </div>
      </PortalScreen>
    </Picture>
  );
}

const STEPS = [
  { name: 'Answer our questions', state: 'done' },
  { name: 'Getting the court papers ready', state: 'done' },
  { name: 'The court has opened the estate', state: 'now' },
  { name: 'Waiting period for creditors', state: 'next' },
  { name: 'Taking care of the estate', state: 'next' },
  { name: 'The estate is closed', state: 'next' },
] as const;

export function PortalStepsPicture() {
  return (
    <Picture name="portal-steps" className="max-w-[300px]"
      label="Example of the All your steps page for a probate case. Two steps are done, the third, The court has opened the estate, is happening now, and three are still to come.">
      <div className="rounded-3xl border border-[#D3DAE8] bg-[#E4E9F3] p-4 shadow-[0_18px_44px_rgba(35,45,54,0.14)]">
        <p className="text-base font-semibold text-[#2C4372]">All your steps</p>
        <ol className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
          {STEPS.map((step, i) => (
            <li key={step.name} className="relative flex gap-3 pb-4 last:pb-0">
              {i < STEPS.length - 1 && <span className={`absolute bottom-0.5 left-3.5 top-8 w-px ${step.state === 'done' ? 'bg-[#2C4372]' : 'bg-slate-200'}`} />}
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${step.state === 'done' ? 'bg-[#2C4372] text-white' : step.state === 'now' ? 'border-2 border-[#2C4372] bg-white text-[#2C4372]' : 'bg-slate-100 text-slate-500'}`}>
                {step.state === 'done' ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className="min-w-0 pt-1">
                <span className={`block text-[13px] leading-snug ${step.state === 'next' ? 'text-slate-600' : 'font-semibold text-slate-900'}`}>{step.name}</span>
                {step.state === 'now' && <span className="block text-xs font-medium text-[#3A5793]">Happening now</span>}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Picture>
  );
}

const LINE = 'h-1.5 rounded-full bg-slate-200';

export function DocumentReviewPicture() {
  return (
    <Picture name="document-review" className="max-w-[520px]"
      label="Example of reviewing a draft will in the client portal. One line is highlighted, the client has typed a change, and there are buttons to ask a question, request a change or approve the document.">
      <div className="overflow-hidden rounded-3xl border border-[#D3DAE8] bg-white shadow-[0_18px_44px_rgba(35,45,54,0.14)]">
        <div className="flex flex-wrap items-center gap-2 border-b border-[#D3DAE8] bg-[#EEF1F8] px-4 py-3">
          <FileText className="h-4 w-4 text-[#2C4372]" />
          <span className="text-sm font-semibold text-[#2C4372]">Last Will and Testament</span>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] text-amber-700">Awaiting Your Review</span>
        </div>
        <div className="grid sm:grid-cols-[1.05fr_1fr]">
          <div className="bg-[#E4E9F3] p-4">
            <div className="rounded-lg bg-white p-4 shadow-sm">
              <p className="text-center font-serif text-[11px] font-bold uppercase leading-snug text-slate-800">Last Will and Testament<br />of Sam Sample</p>
              <div className="mt-3 space-y-2"><div className={LINE} /><div className={LINE} /><div className={`${LINE} w-4/5`} /></div>
              <p className="mt-3 rounded bg-amber-200/80 px-1.5 py-1 font-serif text-[11px] leading-snug text-slate-800">I name my sister, Anna Sample, as Executor.</p>
              <div className="mt-3 space-y-2"><div className={LINE} /><div className={`${LINE} w-11/12`} /><div className={LINE} /><div className={`${LINE} w-3/5`} /></div>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 p-4">
            <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500"><Highlighter className="h-3.5 w-3.5" />Comments</p>
            <p className="rounded border border-slate-100 bg-slate-50 px-2.5 py-2 text-xs leading-relaxed text-slate-600"><span className="font-medium text-slate-700">You:</span> Please add my brother Paul as the backup.</p>
            <div className="mt-auto space-y-2 pt-2 text-center text-xs font-medium">
              <p className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-slate-700"><MessageSquare className="h-3.5 w-3.5" />Ask question</p>
              <p className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-300 py-2 text-amber-800"><Pencil className="h-3.5 w-3.5" />Request a change</p>
              <p className="flex items-center justify-center gap-1.5 rounded-lg bg-[#3A5793] py-2 text-white"><CircleCheck className="h-3.5 w-3.5" />Approve this document</p>
            </div>
          </div>
        </div>
      </div>
    </Picture>
  );
}

const RECIPIENTS = [
  { label: 'Attorney', hint: 'The attorney assigned to your case', picked: true },
  { label: 'Paralegals', hint: 'Goes to the paralegal team' },
  { label: 'Specific team member', hint: 'Choose one person by name' },
];

export function MessagePicture() {
  return (
    <Picture name="message" className="max-w-[360px]"
      label="Example of a new message in the client portal. The client chooses who it is for: their attorney, the paralegals, or a specific team member.">
      <div className="rounded-3xl border border-[#D3DAE8] bg-white p-5 shadow-[0_18px_44px_rgba(35,45,54,0.14)]">
        <p className="flex items-center gap-2 text-base font-semibold text-[#34508A]"><MessageSquare className="h-4 w-4" />Send a Message</p>
        <p className="mt-4 text-xs font-medium text-slate-700">Who is this message for?</p>
        <div className="mt-2 space-y-2">
          {RECIPIENTS.map(({ label, hint, picked }) => (
            <div key={label} className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 ${picked ? 'border-[#2C4372] bg-[#F1F4FA]' : 'border-slate-200 bg-white'}`}>
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${picked ? 'border-[#2C4372]' : 'border-slate-400'}`}>{picked && <span className="h-2 w-2 rounded-full bg-[#2C4372]" />}</span>
              <span><span className="block text-[13px] font-medium text-slate-800">{label}</span><span className="block text-[11px] text-slate-500">{hint}</span></span>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-lg border border-slate-200 px-3 py-2.5 text-[13px] leading-relaxed text-slate-700">Do I need to come to the hearing on March 9?</p>
        <p className="mt-3 rounded-lg bg-[#2C4372] py-2.5 text-center text-[13px] font-medium text-white">Send Message</p>
      </div>
    </Picture>
  );
}

const INCOMING = 'w-fit max-w-[88%] rounded-[1.15rem] rounded-bl-md bg-[#E9E9EB] px-3.5 py-2.5 text-[13px] leading-snug text-black';
const OUTGOING = 'ml-auto w-fit max-w-[80%] rounded-[1.15rem] rounded-br-md bg-[#2F6FDE] px-3.5 py-2.5 text-[13px] leading-snug text-white';

/** `branded` only once carriers have approved the firm's sender (lib/text-updates.ts). */
export function TextMessagesPicture({ branded }: { branded: boolean }) {
  return (
    <Picture name={branded ? 'texts-branded' : 'texts'} className="max-w-[310px]"
      label={`Example of text messages from Illinois Estate Law${branded ? ', with the firm name and logo at the top' : ', sent from (312) 373-0731'}: a reminder of a court date, a question from the client, and a reply from the firm.`}>
      <Phone>
        <div className="bg-white">
          <div className="flex flex-col items-center border-b border-slate-200 bg-[#F6F6F8] px-4 pb-3 pt-5">
            {branded ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#231F20] px-1"><img src="/brands/illinois-estate-law.png" alt="" className="w-full" /></span>
                <span className="mt-1.5 text-[13px] font-semibold text-black">Illinois Estate Law</span>
              </>
            ) : (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9AA3AE] text-white"><MessageSquare className="h-5 w-5" /></span>
                <span className="mt-1.5 text-[13px] font-semibold text-black">(312) 373-0731</span>
              </>
            )}
          </div>
          <div className="space-y-2.5 px-3 py-4">
            <p className={INCOMING}>Illinois Estate Law reminder: Status hearing for Estate of Helen Sample is Tuesday, March 9 at 9:30 AM. Unless your attorney has told you that you need to appear, your appearance is not required. Reply with any questions, or STOP to opt out.</p>
            <p className={OUTGOING}>Thank you! Is there anything I need to send you first?</p>
            <p className={INCOMING}>Nothing right now. We will update your portal after the hearing.</p>
          </div>
          <div className="px-3 pb-4"><p className="rounded-full border border-slate-300 px-3.5 py-2 text-xs text-slate-500">Text message</p></div>
        </div>
      </Phone>
    </Picture>
  );
}

const PRICES = [
  { name: 'Will Package', price: usd(ESTATE_PLANNING.willPackageIndividual), note: 'for one person' },
  { name: 'Trust Package', price: usd(ESTATE_PLANNING.trustPackageIndividual), note: 'for one person' },
  { name: 'Standard Probate', price: usd(PROBATE.standard), note: 'estate with no disputes' },
];

export function PricesPicture() {
  return (
    <div data-picture="prices" className="mx-auto w-full max-w-[420px] rounded-3xl border border-[#D7E2EC] bg-white p-6 shadow-[0_18px_44px_rgba(35,45,54,0.14)]">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#547298]">Flat legal fees</p>
      <ul className="mt-3 divide-y divide-[#E4EBF2]">
        {PRICES.map(({ name, price, note }) => (
          <li key={name} className="flex items-center justify-between gap-4 py-4">
            <span><span className="block font-bold text-[#33414E]">{name}</span><span className="block text-sm text-slate-600">{note}</span></span>
            <span className="text-2xl font-extrabold text-[#33414E]">{price}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-slate-600">For the work listed in each package on our Services &amp; Pricing page.</p>
    </div>
  );
}
