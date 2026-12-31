import { DISPUTED_PROBATE_FEE_NOTE, GUARDIANSHIP_FLAT, GUARDIANSHIP_RETAINER, PROBATE, usd } from './pricing';

/** The asterisk footnote. Use wherever the "Transparent Pricing*" claim appears. */
export const FEE_STRUCTURE_NOTE =
  `Flat fees for estate planning and uncontested probate. ${DISPUTED_PROBATE_FEE_NOTE} ` +
  `Uncontested adult and minor guardianship is a ${usd(GUARDIANSHIP_FLAT.adultUncontested)} flat fee, with court filing fees separate. Contested guardianship uses a ${usd(GUARDIANSHIP_RETAINER.contested)} retainer with hourly billing, not a fixed total fee.`;

/** Short form, for tight UI (badges, bars, cards). */
export const FEE_STRUCTURE_NOTE_SHORT =
  `Contested Probate is ${usd(PROBATE.contestedProbateFlatFee)}; Litigation of Estate varies. Uncontested guardianship is ${usd(GUARDIANSHIP_FLAT.adultUncontested)}; contested guardianship is hourly with a ${usd(GUARDIANSHIP_RETAINER.contested)} retainer.`;

/** Where the asterisk should link. */
export const FEE_STRUCTURE_HREF = '/services-pricing/';

export type MatterPosture = 'uncontested' | 'contested';
export type FeeStructure = 'flat' | 'hourly-retainer';

/** Contested guardianship is hourly with a retainer. Everything else here is one flat fee. */
export function feeStructureFor(posture: MatterPosture, practiceArea?: 'guardianship'): FeeStructure {
  return practiceArea === 'guardianship' && posture === 'contested' ? 'hourly-retainer' : 'flat';
}

export const FEE_STRUCTURE_LABEL: Record<FeeStructure, string> = {
  flat: 'Flat fee',
  'hourly-retainer': 'Retainer with hourly billing',
};

