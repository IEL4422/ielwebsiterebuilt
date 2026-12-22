import { DISPUTED_PROBATE_FEE_NOTE, GUARDIANSHIP_RETAINER, PROBATE, usd } from './pricing';

/** The asterisk footnote. Use wherever the "Transparent Pricing*" claim appears. */
export const FEE_STRUCTURE_NOTE =
  `Flat fees for estate planning and uncontested probate. ${DISPUTED_PROBATE_FEE_NOTE} ` +
  `Adult and minor guardianship, contested or uncontested, requires a ${usd(GUARDIANSHIP_RETAINER.adultUncontested)} retainer with hourly billing, not a fixed total fee.`;

/** Short form, for tight UI (badges, bars, cards). */
export const FEE_STRUCTURE_NOTE_SHORT =
  `Contested Probate is ${usd(PROBATE.contestedProbateFlatFee)}; Litigation of Estate varies. Guardianship uses a ${usd(GUARDIANSHIP_RETAINER.adultUncontested)} retainer with hourly billing.`;

/** Where the asterisk should link. */
export const FEE_STRUCTURE_HREF = '/services-pricing/';

export type MatterPosture = 'uncontested' | 'contested';
export type FeeStructure = 'flat' | 'hourly-retainer';

/** Guardianship is always hourly with a retainer. Contested Probate is one flat fee. */
export function feeStructureFor(_posture: MatterPosture, practiceArea?: 'guardianship'): FeeStructure {
  return practiceArea === 'guardianship' ? 'hourly-retainer' : 'flat';
}

export const FEE_STRUCTURE_LABEL: Record<FeeStructure, string> = {
  flat: 'Flat fee',
  'hourly-retainer': 'Retainer with hourly billing',
};

