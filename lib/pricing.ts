/**
 * ============================================================================
 * CANONICAL PRICING SOURCE OF TRUTH — Illinois Estate Law
 * ============================================================================
 *
 * EVERY price the firm charges lives HERE and ONLY here. No page, component,
 * schema block, llms.txt entry, county page, comparison table, portal surface,
 * or CSA may hardcode a dollar figure. They all import from this file.
 *
 * Current requested pricing: an uncontested adult or minor guardianship is a $5,000
 * flat fee (Mary 2026-12-30). Contested and emergency guardianship use a $3,500
 * retainer with hourly billing, replenished to $3,500 at $1,500 (Mary 2026-12-22). Three base probate packages: Standard
 * Probate $5,500 for an uncontested estate of any size and Contested Probate $7,250,
 * including negotiation, collaboration and settlement discussions (Mary 2026-12-27);
 * Litigation of Estate varies (consultation required, quoted on a case by case
 * basis). There is no separate package for estates over $4 million any more.
 * Probate + Guardianship (uncontested probate plus an uncontested minor or adult
 * guardianship for an heir) is an $8,000 flat fee (Mary 2026-12-29).
 * Trust Administration Consulting is $3,500 per year. There are no event fees.
 * Trust Dispute Negotiation is a $3,500 flat fee, out of court only (Mary 2026-12-29).
 * The retainer is not a fixed total fee. Rates and replenishment terms belong
 * in the written engagement; no statewide hourly-billing mandate is asserted.
 */

export type BillingModel = 'flat_all_inclusive' | 'hourly_retainer' | 'flat_annual';

export const BILLING_MODEL_LABEL: Record<BillingModel, string> = {
  flat_all_inclusive: 'Fixed legal fee (listed third-party costs excluded)',
  hourly_retainer: 'Retainer with hourly billing',
  flat_annual: 'Flat annual fee',
};

/**
 * Legacy internal hourly-rate references. These are not public package prices.
 *
 * 755 ILCS 5/27-2: where fees are paid from a ward's or decedent's estate the
 * COURT determines reasonable compensation. Contemporaneous time records are the
 * evidentiary basis of the fee, not a billing convenience.
 */
export const RATES = {
  /**
   * Retained for historical compatibility with internal code and tests. Public
   * guardianship copy must use GUARDIANSHIP_RATES below.
   */
  attorneyHourly: 425,
  /** Confirmed 2026-08-06 (StaffPortal PR #345) and unchanged. */
  paralegalHourly: 175,
} as const;

/**
 * Legacy compatibility alias. Do not use it in public package copy; use PROBATE below.
 */
export const RETAINERS = {
  /** Historical contested-probate retainer. Contested Probate is now PROBATE.contestedProbateFlatFee. */
  contestedProbate: 5000,
} as const;

/** Legacy compatibility values. Not part of the public contested-package offer. */
export const RETAINER_FLOORS = {
  contestedProbate: 2500,
} as const;

/** Uncontested guardianship, one flat fee in every county (Mary, Dec 30 2026). */
export const GUARDIANSHIP_FLAT = {
  adultUncontested: 5000,
  minorUncontested: 5000,
} as const;

/** Contested and emergency guardianship retainers; hourly billing, not fixed total fees. */
export const GUARDIANSHIP_RETAINER = {
  /** Emergency temporary guardianship plus the full adult case. */
  emergency: 3500,
  /** Objection, competing petition or guardian removal, adult or minor. */
  contested: 3500,
  /** The client replenishes back to the full retainer when the balance reaches this. */
  replenishAt: 1500,
} as const;

/**
 * Rates for new hourly guardianship engagements only: contested and emergency (Mary, Dec 22 2026).
 * Cook County attorney rate: Mary, Dec 27 2026. It is the firm's own rate for cases filed
 * there. Never write that a court sets or caps it: no such order exists.
 */
export const GUARDIANSHIP_RATES = {
  guardianshipAttorneyHourly: 375,
  cookGuardianshipAttorneyHourly: 325,
  guardianshipParalegalHourly: 175,
} as const;

/** The one sentence fragment every page uses for the rates. */
export const GUARDIANSHIP_RATES_TEXT =
  `${usd(GUARDIANSHIP_RATES.guardianshipAttorneyHourly)} per attorney hour (${usd(GUARDIANSHIP_RATES.cookGuardianshipAttorneyHourly)} for cases filed in Cook County) and ${usd(GUARDIANSHIP_RATES.guardianshipParalegalHourly)} per paralegal hour`;

/** Mirrors section 2.11a of the guardianship agreement. */
export const GUARDIANSHIP_ESTATE_FEES_NOTE =
  'If any fees are to be paid from the ward’s estate, the court must approve them first and may allow less than the amount billed.';

/** The sentence every page uses for the uncontested fee. */
export const GUARDIANSHIP_FLAT_NOTE =
  `An uncontested adult or minor guardianship is a ${usd(GUARDIANSHIP_FLAT.adultUncontested)} flat fee in every Illinois county. Court filing fees, bond premiums and guardian ad litem fees are separate.`;

/** What a case that turns contested costs. Mirrors section 2.10 of the flat-fee agreement. */
export const GUARDIANSHIP_TURNS_CONTESTED_NOTE =
  `The flat fee covers an uncontested guardianship only. If anyone objects or files a competing petition, you sign a contested guardianship agreement, billed hourly with a ${usd(GUARDIANSHIP_RETAINER.contested)} retainer, before contested work begins. Any part of the flat fee not yet earned is credited toward that retainer.`;

/** The hourly engagements: contested and emergency. */
export const GUARDIANSHIP_HOURLY_NOTE =
  `Contested and emergency guardianship engagements are billed at ${GUARDIANSHIP_RATES_TEXT}. When the retainer balance reaches ${usd(GUARDIANSHIP_RETAINER.replenishAt)}, it is replenished to ${usd(GUARDIANSHIP_RETAINER.contested)}. ${GUARDIANSHIP_ESTATE_FEES_NOTE} Existing signed engagements are honored.`;

export const CONTESTED_GUARDIANSHIP_FEE_NOTE =
  `Contested guardianship uses a ${usd(GUARDIANSHIP_RETAINER.contested)} retainer with hourly billing, at ${GUARDIANSHIP_RATES_TEXT}. The retainer is applied to hourly legal work and is not a fixed total fee. When the balance reaches ${usd(GUARDIANSHIP_RETAINER.replenishAt)}, it is replenished to ${usd(GUARDIANSHIP_RETAINER.contested)}. ${GUARDIANSHIP_ESTATE_FEES_NOTE} Existing signed engagements are honored.`;

/** Public timing promise for the emergency/rush adult-guardianship package. */
export const EMERGENCY_GUARDIANSHIP_FILING_TIMELINE =
  'Includes filing of the emergency motion and temporary-guardianship petition during the same calendar week when purchased by Tuesday.';

/**
 * Annual guardianship compliance (flat_annual). LOCKED. The recurring-revenue
 * line — mandatory, court-required, on a file the firm already holds, and the
 * client cannot opt out.
 *
 *   - Annual Report on the Ward: 755 ILCS 5/11a-17(b). $750 per year, every year
 *     the guardianship continues. Portal-templated; highest margin service in the
 *     firm. This is a RECURRING charge, separate from the flat fee — say so
 *     wherever the uncontested guardianship fee is quoted.
 *   - Annual Estate Accounting: 755 ILCS 5/24-11. NOT automated — assembling the
 *     evidence for every disbursement is real paralegal time.
 */
export const GUARDIANSHIP_COMPLIANCE = {
  annualReportPerson: 750,
  annualAccountingEstate: 2500,
  compliancePlanBundled: 3000,
} as const;

/**
 * Third-party pass-through / billable costs. NOT firm revenue.
 * These may be separate third-party costs when applicable. Disclose always.
 */
export const GUARDIANSHIP_COSTS = {
  galFeeLow: 1500,
  galFeeHigh: 2500,
  galHourlyLow: 225,
  galHourlyHigh: 275,
  filingPersonOnly: 50,
  filingEstateUnder15k: 70,
  filingEstateOver15k: 105,
  /** Minor guardianship filing + appearance fees eliminated 10/1/2025 (M.R. 29741). */
  filingMinorGuardianship: 0,
} as const;

/** Probate flat fees (flat_all_inclusive). Carve-out: surety bond premium. */
export const PROBATE = {
  bondInLieu: 1500,
  /** Small Estate Administration: small estate affidavit + attorney letter of
   *  direction. Replaces the retired $3,500 'Small Estate Probate' package and
   *  the retired standalone Small Estate Affidavit. Mary 2026-09-08. */
  smallEstateAdministration: 1000,
  /** Uncontested estates of any size. Mary 2026-12-27. */
  standard: 5500,
  /** Contested Probate: everything in Standard Probate plus negotiation, collaboration
   *  and settlement discussions, for one flat fee. Mary 2026-12-27. */
  contestedProbateFlatFee: 7250,
  /** Probate + Guardianship: uncontested probate plus an uncontested minor OR adult
   *  guardianship for an heir who is a minor or an adult with a disability. One flat
   *  fee that covers both cases. Client picks minor or adult
   *  at checkout in the portal. Mary 2026-11-20. */
  probateGuardianship: 8000,
  reopening: 2500,
  heirRepresentation: 2500,
  spousalRepresentation: 3500,
  partialProbate: 3500,
  documentReview: 500,
} as const;

/** Standard and Contested Probate are the same fee for an estate of any size. */
export const ESTATE_TAX_RETURN_NOTE =
  'Estate tax returns are not included in a probate fee; an accountant prepares them separately.';

/** Contested Probate: one flat fee. Existing signed engagements keep their own terms. */
export const CONTESTED_PROBATE_FEE_NOTE =
  `Contested Probate is a ${usd(PROBATE.contestedProbateFlatFee)} flat fee that includes negotiation, collaboration and settlement discussions with heirs, other parties and their attorneys. If the dispute has to be litigated, such as a will contest or a trial, that work is Litigation of Estate, which is quoted separately after a consultation.`;

/** Litigation of Estate has no list price. */
export const LITIGATION_OF_ESTATE_FEE_NOTE =
  'The fee for Litigation of Estate varies. A consultation is required, and each matter is quoted on a case by case basis before work begins.';

/** The two disputed-estate packages in one line, for mixed surfaces. */
export const DISPUTED_PROBATE_FEE_NOTE =
  `Contested Probate is a ${usd(PROBATE.contestedProbateFlatFee)} flat fee that includes negotiation, collaboration and settlement discussions with heirs, other parties and their attorneys. Litigation of Estate varies: a consultation is required and the fee is quoted on a case by case basis.`;

/** Mixed-practice surfaces must distinguish probate from guardianship. */
export const CONTESTED_FEE_NOTE =
  `${DISPUTED_PROBATE_FEE_NOTE} ${CONTESTED_GUARDIANSHIP_FEE_NOTE}`;

/** Estate planning — unchanged, live and approved. */
export const ESTATE_PLANNING = {
  trustPackageIndividual: 3500,
  trustPackageJoint: 5000,
  probateAvoidanceIndividual: 1750,
  probateAvoidanceJoint: 2250,
  willPackageIndividual: 1250,
  willPackageJoint: 1750,
  diyReviewIndividual: 750,
  diyReviewJoint: 1000,
  estateTaxPackageIndividual: 15000,
  estateTaxPackageJoint: 20000,
  /** Standalone advanced-trust services. */
  medicaidAssetProtectionTrust: 4000,
  /** Couple (one joint MAPT or two individual MAPTs). Mary 2026-11-20: joint stays $5,000. */
  medicaidAssetProtectionTrustJoint: 5000,
  /** Complete plan built around a MAPT in place of the revocable trust (portal mapt-package). */
  maptPackageIndividual: 6000,
  maptPackageJoint: 7500,
  irrevocableLifeInsuranceTrust: 4000,
  /** Legacy compatibility value for other advanced irrevocable-trust references. */
  irrevocableTrust: 4000,
  annualReviewMembership: 199,
} as const;

/** A la carte — unchanged. */
export const A_LA_CARTE = {
  revocableTrustIndividual: 2500,
  revocableTrustJoint: 3500,
  willIndividual: 750,
  willJoint: 1250,
  powersOfAttorneyIndividual: 500,
  powersOfAttorneyJoint: 750,
  healthcareDirective: 350,
  trustRestatementIndividual: 2000,
  trustRestatementJoint: 3000,
  willAmendmentIndividual: 500,
  willAmendmentJoint: 750,
  specialNeedsPlanning: 4000,
  /** One advanced irrevocable trust with estate-tax planning. $5,000 everywhere: website, portal and agreement. Mary 2026-12-29. */
  estateTaxPlanningAddOn: 5000,
  /** Every standalone deed (TODI, quitclaim, life estate, additional deed to trust), recording included. Mary 2026-11-30. */
  deed: 750,
} as const;

/** Annual consulting; existing ten-hour scope retained. */
export const TRUST_ADMIN = {
  consultingAnnual: 3500,
  /** Trust Dispute Negotiation: one flat fee, out of court only. Mary 2026-12-29. */
  disputeNegotiation: 3500,
} as const;

/** Every page that offers Trust Dispute Negotiation says this, in these words (Mary 2026-12-29). */
export const TRUST_DISPUTE_LIMITS =
  'This service is out of court only. We do not handle trust litigation, and we do not file anything with a court. Negotiating does not extend a court deadline, so if you may need to go to court, you will need a litigation attorney before the deadline passes.';

/** Real estate — three public flat-fee structures. Sale Representation covers a buyer or a seller (Mary 2026-11-19). */
export const REAL_ESTATE = {
  saleRepresentation: 750,
  fsboRepresentation: 1500,
  bondInLieuOfProbate: 1500,
} as const;

/** Business formation and trademarks. State filing and USPTO registration fees are included (Mary 2026-11-19). */
export const BUSINESS = {
  llcFormation: 750,
  trademarkRegistration: 1500,
  /** LLC, trademark, operating agreement and EIN, filing fees included (portal small-business-full). */
  smallBusinessPackage: 2000,
  /** LLC, operating agreement and EIN, state filing fee included (portal business-essentials). */
  businessEssentials: 1000,
} as const;

/**
 * The conversion clause. Required in every uncontested guardianship engagement
 * (adult and minor, one flat fee). If anyone objects, the client signs a
 * contested agreement, billed hourly against a retainer.
 *
 * NOTE: this protects against a FORMAL objection or competing petition — the
 * event that moves an uncontested matter into contested litigation.
 */
export const CONVERSION_CLAUSE = GUARDIANSHIP_TURNS_CONTESTED_NOTE;

/** Court-approval disclosure. 755 ILCS 5/27-2; ISBA Ethics Op. 13-01. */
export const COURT_APPROVAL_DISCLOSURE =
  'Where attorney fees are paid from a ward’s estate or a decedent’s estate, Illinois law ' +
  'requires that those fees be reasonable and approved by the court (755 ILCS 5/27-2). Fees paid ' +
  'personally by a family member or other third party are governed by the engagement agreement.';

/* -------------------------------------------------------------------------- */

/** 3500 -> "$3,500" */
export function usd(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}
/** 450 -> "$450 / hour" */
export function hourly(n: number): string {
  return `${usd(n)} / hour`;
}
/** 1500, 2500 -> "$1,500–$2,500" */
export function usdRange(low: number, high: number): string {
  return `${usd(low)}–${usd(high)}`;
}
/** Standard hourly-matter pricing label. */
export function retainerLabel(retainer: number): string {
  return `${usd(retainer)} retainer; hourly billing`;
}

/**
 * PAYMENT ROUTING. Flat-fee matters use Stripe. Hourly guardianship retainers
 * go to the client trust account through LawPay.
 */
export const PAYMENT_METHOD = {
  lawpay_trust: 'Paid via LawPay (client trust)',
  stripe: 'Paid via Stripe',
} as const;
export type PaymentMethod = keyof typeof PAYMENT_METHOD;

/** Hourly retainer -> LawPay trust; flat models -> Stripe. */
export function paymentMethodFor(billingModel: BillingModel): PaymentMethod {
  return billingModel === 'hourly_retainer' ? 'lawpay_trust' : 'stripe';
}

export const PRICING = {
  RATES,
  RETAINERS,
  RETAINER_FLOORS,
  GUARDIANSHIP_FLAT,
  GUARDIANSHIP_RETAINER,
  GUARDIANSHIP_RATES,
  GUARDIANSHIP_COMPLIANCE,
  GUARDIANSHIP_COSTS,
  PROBATE,
  ESTATE_PLANNING,
  A_LA_CARTE,
  TRUST_ADMIN,
  REAL_ESTATE,
  BUSINESS,
} as const;
