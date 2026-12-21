import { CONTESTED, DISPUTED_PROBATE_FEE_NOTE, PROBATE, usd } from './pricing';

/** The asterisk footnote. Use wherever the "Transparent Pricing*" claim appears. */
export const FEE_STRUCTURE_NOTE =
  'Flat fees for estate planning and uncontested probate. Uncontested adult and minor guardianship require a $5,000 retainer with hourly billing. ' +
  `${DISPUTED_PROBATE_FEE_NOTE} ` +
  `Contested guardianship starts with ${usd(CONTESTED.guardianshipInitialFlatFee)} for a defined initial scope, not the entire contest, and may incur additional flat fees only when listed litigation events actually occur.`;

/** Short form, for tight UI (badges, bars, cards). */
export const FEE_STRUCTURE_NOTE_SHORT =
  `Contested Probate is ${usd(PROBATE.contestedProbateFlatFee)}; Litigation of Estate varies. Contested guardianship starts with ${usd(CONTESTED.guardianshipInitialFlatFee)}, and event-based flat fees may apply.`;

/** Where the asterisk should link. */
export const FEE_STRUCTURE_HREF = '/services-pricing/';

export type MatterPosture = 'uncontested' | 'contested';
export type FeeStructure = 'flat' | 'staged-flat' | 'hourly-retainer';

/** Guardianship is hourly unless a separate contested scope applies. Contested Probate is one flat fee. */
export function feeStructureFor(posture: MatterPosture, practiceArea?: 'guardianship'): FeeStructure {
  if (practiceArea !== 'guardianship') return 'flat';
  return posture === 'contested' ? 'staged-flat' : 'hourly-retainer';
}

export const FEE_STRUCTURE_LABEL: Record<FeeStructure, string> = {
  flat: 'Flat fee',
  'hourly-retainer': 'Retainer with hourly billing',
  'staged-flat': 'Starts with a flat fee',
};

