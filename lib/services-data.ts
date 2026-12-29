import { A_LA_CARTE, BUSINESS, CONTESTED_PROBATE_FEE_NOTE, CONTESTED_GUARDIANSHIP_FEE_NOTE, ESTATE_TAX_RETURN_NOTE, TRUST_DISPUTE_LIMITS, LITIGATION_OF_ESTATE_FEE_NOTE, EMERGENCY_GUARDIANSHIP_FILING_TIMELINE, ESTATE_PLANNING, GUARDIANSHIP_COMPLIANCE, GUARDIANSHIP_RETAINER, GUARDIANSHIP_HOURLY_NOTE, PROBATE, REAL_ESTATE, TRUST_ADMIN, usd } from './pricing';

export type StandardizedCaseType = 'Estate Planning' | 'Probate' | 'Bond in Lieu of Probate' | 'Trust Administration' | 'Real Estate' | 'Guardianship' | 'Small Business';

export type StandardizedServiceName =
  | 'Individual Trust Package'
  | 'Joint Trust Package'
  | 'Individual Will Package'
  | 'Joint Will Package'
  | 'Individual Probate Avoidance Package'
  | 'Joint Probate Avoidance Package'
  | 'Individual DIY Estate Plan Review'
  | 'Joint DIY Estate Plan Review'
  | 'Individual Estate Tax Planning Package'
  | 'Joint Estate Tax Planning Package'
  | 'Individual Trust - A La Carte'
  | 'Joint Trust - A La Carte'
  | 'Individual Will - A La Carte'
  | 'Joint Will - A La Carte'
  | 'Individual Power of Attorney - A La Carte'
  | 'Joint Power of Attorney - A La Carte'
  | 'Individual Healthcare Directive - A La Carte'
  | 'Quit Claim Deed - A La Carte'
  | 'Transfer on Death Instrument - A La Carte'
  | 'Life Estate Deed - A La Carte'
  | 'Individual Trust Restatement - A La Carte'
  | 'Joint Trust Restatement - A La Carte'
  | 'Individual Will Amendment - A La Carte'
  | 'Joint Will Amendment - A La Carte'
  | 'Special Needs Planning - Add-On'
  | 'Medicaid Asset Protection Trust'
  | 'Medicaid Asset Protection Trust Package'
  | 'Irrevocable Life Insurance Trust'
  | 'Estate Tax Planning - Add-On'
  | 'Probate (Tier 1)'
  | 'Probate (Tier 2)'
  | 'Probate (Tier 3)'
  | 'Probate (Tier 4)'
  | 'Small Estate Administration'
  | 'Bond in Lieu of Probate'
  | 'Standard Probate'
  | 'Probate + Guardianship'
  | 'Probate Reopening'
  | 'Contested Probate'
  | 'Litigation of Estate'
  | 'Partial Probate'
  | 'Heir Representation'
  | 'Spousal Representation'
  | 'Document Review'
  | 'Annual Review Membership'
  | 'Trust Funding - A La Carte'
  | 'Sale Representation'
  | 'For Sale By Owner Representation'
  | 'Trust Administration Consulting'
  | 'Trust Dispute Negotiation'
  | 'Adult Guardianship'
  | 'Emergency Temporary Adult Guardianship'
  | 'Minor Guardianship'
  | 'Annual Report on the Ward'
  | 'Contested Guardianship'
  | 'LLC Formation'
  | 'Trademark Registration'
  | 'Small Business Package'
  | 'Business Essentials Package';

export interface Service {
  id: string;
  name: string;
  subtitle?: string;
  category: 'estate-planning' | 'probate' | 'a-la-carte' | 'real-estate' | 'guardianship' | 'small-business';
  standardizedCaseType: StandardizedCaseType;
  standardizedServiceName: {
    individual: StandardizedServiceName;
    joint: StandardizedServiceName;
  } | StandardizedServiceName;
  individualPrice?: number;
  jointPrice?: number;
  fixedPrice?: number;
  pricingLabel?: string;
  requiresConsultation?: boolean;
  description: string;
  includes: string[];
  note?: string;
  addOns?: Array<{
    id: string;
    name: string;
    price: number;
    isSubscription?: boolean;
    description: string;
  }>;
}

export function getStandardizedServiceName(service: Service, clientType: 'individual' | 'joint'): string {
  if (typeof service.standardizedServiceName === 'string') {
    return service.standardizedServiceName;
  }
  return service.standardizedServiceName[clientType];
}

const estatePlanningAddOns = [
  {
    id: 'special-needs-planning',
    name: 'Special Needs Planning',
    price: A_LA_CARTE.specialNeedsPlanning,
    description: 'Special needs trust planning and documentation'
  },
  {
    id: 'estate-tax-planning',
    name: 'Estate Tax Planning',
    price: A_LA_CARTE.estateTaxPlanningAddOn,
    description: 'Federal and Illinois estate-tax planning, including one advanced irrevocable trust.'
  },
  {
    id: 'annual-maintenance',
    name: 'Annual Maintenance Membership',
    price: ESTATE_PLANNING.annualReviewMembership,
    isSubscription: true,
    description: 'Annual attorney review meeting and one limited trust amendment each year, notarization included.'
  }
];

export const estatePlanningPackages: Service[] = [
  {
    id: 'trust-package',
    name: 'Trust Package',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Trust Package', joint: 'Joint Trust Package' },
    individualPrice: 3500,
    jointPrice: 5000,
    description: 'Comprehensive trust-based estate plan. Joint package includes two complete sets of all documents listed. Trust may be joint, individual, or one of each.',
    includes: [
      'Revocable Living Trust',
      'Pour Over Will',
      'Power of Attorney for Healthcare',
      'Power of Attorney for Property',
      'Healthcare Directive (Living Will)',
      'HIPAA Authorization',
      'End of Life Planner (complimentary gift)',
      'Personal Property Memorandum',
      '1 deed of real estate into the trust, recording included',
      'Trust Funding Guidance',
      'Online or Mobile Notarization',
      'Physical & Digital Portfolio',
      'Client Portal Access',
      'Attorney consultations related to the included scope'
    ],
    addOns: estatePlanningAddOns
  },
  {
    id: 'probate-avoidance-package',
    name: 'Probate Avoidance Package',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Probate Avoidance Package', joint: 'Joint Probate Avoidance Package' },
    individualPrice: 1750,
    jointPrice: 2250,
    description: 'Essential documents to avoid probate. Joint package includes two complete sets of all documents listed.',
    includes: [
      'Last Will & Testament',
      'Power of Attorney for Healthcare',
      'Power of Attorney for Property',
      'Transfer on Death Instrument (TODI) for Real Estate',
      'Healthcare Directive (Living Will)',
      'HIPAA Authorization',
      'End of Life Planner (complimentary gift)',
      'Personal Property Memorandum',
      'Online or Mobile Notarization',
      'Physical & Digital Portfolio',
      'Client Portal Access',
      'Attorney consultations related to the included scope'
    ],
    addOns: estatePlanningAddOns
  },
  {
    id: 'will-package',
    name: 'Will Package',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Will Package', joint: 'Joint Will Package' },
    individualPrice: 1250,
    jointPrice: 1750,
    description: 'Complete will-based estate plan. Joint package includes two complete sets of all documents listed.',
    includes: [
      'Last Will & Testament',
      'Power of Attorney for Healthcare',
      'Power of Attorney for Property',
      'Healthcare Directive (Living Will)',
      'HIPAA Authorization',
      'End of Life Planner (complimentary gift)',
      'Personal Property Memorandum',
      'Online or Mobile Notarization',
      'Physical & Digital Estate Planning Portfolio',
      'Client Portal Access',
      'Attorney consultations related to the included scope'
    ],
    addOns: estatePlanningAddOns
  },
  {
    id: 'diy-estate-plan-review',
    name: 'DIY Estate Plan Review',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual DIY Estate Plan Review', joint: 'Joint DIY Estate Plan Review' },
    individualPrice: ESTATE_PLANNING.diyReviewIndividual,
    jointPrice: ESTATE_PLANNING.diyReviewJoint,
    description: 'Professional review of existing documents. Joint package covers up to 5 documents per person.',
    includes: [
      'Comprehensive review and redlining of previously drafted estate planning documents (up to 5 documents)',
      '1-Hour Attorney Review Session'
    ],
    addOns: estatePlanningAddOns
  },
  {
    id: 'estate-tax-planning-package',
    name: 'Estate Tax Planning Package',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Estate Tax Planning Package', joint: 'Joint Estate Tax Planning Package' },
    individualPrice: ESTATE_PLANNING.estateTaxPackageIndividual,
    jointPrice: ESTATE_PLANNING.estateTaxPackageJoint,
    description: `Fixed-fee estate-tax planning package. Includes one advanced irrevocable trust; each additional advanced trust is ${usd(ESTATE_PLANNING.irrevocableTrust)}.`,
    includes: [
      'All documents included in the Trust Package',
      'Federal & Illinois Estate Tax Planning',
      'One advanced irrevocable trust selected for the approved planning strategy'
    ],
    addOns: []
  },
  {
    id: 'medicaid-asset-protection-trust',
    name: 'Medicaid Asset Protection Trust',
    subtitle: 'Standalone long-term-care asset-protection planning',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Medicaid Asset Protection Trust',
    individualPrice: ESTATE_PLANNING.medicaidAssetProtectionTrust,
    jointPrice: ESTATE_PLANNING.medicaidAssetProtectionTrustJoint,
    description: 'A standalone Illinois Medicaid Asset Protection Trust (MAPT) engagement for advance long-term-care planning. The strategy is designed around Medicaid transfer rules and the five-year look-back period; it is not a crisis Medicaid application or a promise of eligibility.',
    includes: [
      'Long-term-care goals, asset, family, and five-year look-back review',
      'Custom Illinois Medicaid Asset Protection Trust',
      'Trustee, beneficiary, retained-rights, and distribution design',
      'Written funding plan for appropriate assets',
      'One Illinois deed transferring real estate to the trust, including recording fees',
      'Coordination with the client’s financial and tax professionals as needed',
      'Online or Mobile Notarization',
      'Client Portal Access',
      'Attorney consultations related to the included scope'
    ],
    note: 'Standalone service; no other estate-planning package is required. Medicaid applications, crisis planning for care expected within five years, tax returns, appraisals, financial advice, and additional deeds are separate. Medicaid eligibility depends on timing, transfers, assets, income, and then-current law.',
    addOns: []
  },
  {
    id: 'medicaid-asset-protection-trust-package',
    name: 'Medicaid Asset Protection Trust Package',
    subtitle: 'A complete estate plan built around a Medicaid Asset Protection Trust',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Medicaid Asset Protection Trust Package',
    individualPrice: ESTATE_PLANNING.maptPackageIndividual,
    jointPrice: ESTATE_PLANNING.maptPackageJoint,
    description: 'A full estate plan for advance long-term-care planning. A Medicaid Asset Protection Trust takes the place of the revocable trust, and the package adds your will, powers of attorney, and the rest of the documents in the Trust Package. Couples may choose one joint MAPT or two individual MAPTs.',
    includes: [
      'Review of advance-planning goals and assets',
      'Custom Illinois Medicaid Asset Protection Trust and support documents',
      'Will, financial and healthcare powers of attorney, living will, HIPAA authorization, and personal property memorandum',
      'One Illinois deed transferring real estate to the trust, including recording fees (one property total for a couple)',
      'Customized Trust Funding Guide and Trustee Guide',
      'Online or Mobile Notarization',
      'Physical & Digital Estate Planning Portfolio',
      'Client Portal Access',
      'Attorney consultations related to the included scope'
    ],
    note: 'Advance Medicaid planning only. The package price is the total; it replaces, rather than adds to, the revocable trust. Medicaid applications, denials, appeals, crisis representation, additional deeds, tax returns, appraisals, and ongoing administration are separate.',
    addOns: []
  },
  {
    id: 'irrevocable-life-insurance-trust',
    name: 'Irrevocable Life Insurance Trust (ILIT)',
    subtitle: 'Standalone life-insurance and estate-tax planning trust',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Irrevocable Life Insurance Trust',
    fixedPrice: ESTATE_PLANNING.irrevocableLifeInsuranceTrust,
    description: 'A standalone Irrevocable Life Insurance Trust engagement for clients who want a properly structured trust to own life insurance and coordinate death-benefit administration with their estate plan. No base estate-planning package is required.',
    includes: [
      'Estate-tax, policy, ownership, beneficiary, and family-goal review',
      'Custom Illinois Irrevocable Life Insurance Trust',
      'Trustee, beneficiary, distribution, and withdrawal-right provisions',
      'Coordination with the client’s insurance and tax professionals as needed',
      'Policy assignment or new-policy ownership guidance',
      'Crummey withdrawal-notice forms and first-year administration guidance',
      'Online or Mobile Notarization',
      'Client Portal Access',
      'Attorney consultations related to the included scope'
    ],
    note: 'Standalone service; no other estate-planning package is required. Insurance premiums and products, trustee services, ongoing annual notices or administration, valuations, and gift- or income-tax returns are not included.',
    addOns: []
  },
  {
    id: 'annual-review-membership',
    name: 'Annual Review Membership',
    category: 'estate-planning',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Annual Review Membership',
    fixedPrice: ESTATE_PLANNING.annualReviewMembership,
    description: 'Annual review meeting to ensure your estate plan stays current, plus one limited trust amendment during the membership year, notarization included.',
    includes: [
      'Annual review meeting with attorney',
      'One limited trust amendment each year, notarization included',
      'Priority scheduling',
      'Phone and email support',
      'Document storage and access'
    ]
  }
];

const probateIncludes = [
  'All required filings with the Probate Court from opening through closing',
  'Appearance and handling of all court hearings and court appearances',
  'Opening of Estate Bank Account',
  'Obtaining Estate EIN',
  'Asset & Debt Search',
  'ALL filing fees and publication fees are included in the price',
  'All required notices',
  'Estate accounting',
  'Heir and attorney communications',
  'Responses to creditors',
  'Creditor Notification & Publication',
  'Requesting Tax Records & Transcripts',
  'Transfer of Real Estate via Deed, if necessary (includes all recording fees)',
  'Attorney consultations related to the included scope'
];

/** Contested Probate: everything in Standard Probate plus negotiation, collaboration and settlement. */
const contestedProbateIncludes = [
  'Negotiation, collaboration and settlement discussions with heirs, other parties and their attorneys',
  ...probateIncludes
];

const litigationOfEstateIncludes = [
  'Attorney representation in the estate litigation described in your written quote',
  'Pleadings, motions and court appearances in the quoted scope',
  'Negotiation with heirs, other parties and their attorneys'
];

const probateNote = `Surety bond premium, if required, is paid directly to the bond provider and is NOT included in the flat fee. ${ESTATE_TAX_RETURN_NOTE}`;

/**
 * Probate + Guardianship: everything in Standard Probate plus an uncontested
 * minor OR adult guardianship for one heir. A flat fee, unlike the standalone
 * guardianship retainers below.
 */
const probateGuardianshipIncludes = [
  ...probateIncludes.filter((item) => item !== 'Attorney consultations related to the included scope'),
  'Guardianship petition for the heir: minor guardianship (heir under 18) or adult guardianship (adult heir with a disability)',
  'Physician-report and guardian ad litem coordination for an adult guardianship',
  'Preparation for and appearance at the guardianship court hearing',
  'Order appointing the guardian and letters of office',
  'Guidance on the guardian\'s duties after appointment',
  'Guardianship court filing fees',
  'Attorney consultations related to the included scope'
];

const probateGuardianshipNote = `Uncontested matters only. Surety bond premiums, if required for the estate or the guardianship, are paid directly to the bond provider and are NOT included in the flat fee. Also not included: guardian ad litem fees, annual guardianship reports and accountings after appointment (the annual report on the ward is ${usd(GUARDIANSHIP_COMPLIANCE.annualReportPerson)} each year it is filed), contested matters, and tax returns.`;

export const probatePackages: Service[] = [
  {
    id: 'small-estate-administration',
    name: 'Small Estate Administration',
    subtitle: 'Small Estate Affidavit and Attorney Letter of Direction — no probate case opened',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Small Estate Administration',
    fixedPrice: 1000,
    description: 'Illinois permits qualifying personal estates of $150,000 or less, with no individually owned real estate, to be settled with a sworn affidavit instead of opening probate. This service prepares the affidavit and attorney letter of direction for the institution holding the asset.',
    includes: [
      'Small Estate Affidavit',
      'Attorney Letter of Direction',
      'Asset Search'
    ],
    note: 'This is not a probate court filing. If an institution refuses the affidavit and requires Letters of Office, the matter becomes a Standard Probate and is quoted separately.',
    addOns: []
  },
  {
    id: 'standard-probate',
    name: 'Standard Probate',
    subtitle: 'Uncontested estates of any size',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Standard Probate',
    fixedPrice: PROBATE.standard,
    description: 'Full uncontested probate administration from opening through closing for an estate of any size. If the matter becomes contested, a separate written contested-matter scope applies.',
    includes: probateIncludes,
    note: probateNote,
    addOns: []
  },
  {
    id: 'contested-probate',
    name: 'Contested Probate',
    subtitle: 'Includes negotiation, collaboration and settlement discussions',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Contested Probate',
    fixedPrice: PROBATE.contestedProbateFlatFee,
    description: `Full probate administration from opening through closing when heirs or other parties disagree. ${CONTESTED_PROBATE_FEE_NOTE}`,
    includes: contestedProbateIncludes,
    note: probateNote,
    addOns: []
  },
  {
    id: 'litigation-of-estate',
    name: 'Litigation of Estate',
    subtitle: 'Consultation required',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Litigation of Estate',
    pricingLabel: 'Varies',
    requiresConsultation: true,
    description: `For a will contest, disputed heirship, or another estate dispute that has to be litigated. ${LITIGATION_OF_ESTATE_FEE_NOTE}`,
    includes: litigationOfEstateIncludes,
    addOns: []
  },
  {
    id: 'probate-guardianship',
    name: 'Probate + Guardianship',
    subtitle: 'For the estate administrator who will also be guardian of a minor or disabled heir',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Probate + Guardianship',
    fixedPrice: PROBATE.probateGuardianship,
    description: 'Only for someone who will serve as the estate\'s administrator and also be appointed guardian of an heir who is a minor or an adult with a disability, most often a parent whose minor child is inheriting. If someone else will be the guardian, this package does not apply: choose Standard Probate and a separate guardianship, or book a free consultation. One flat fee covers the full uncontested probate, from opening through closing, and an uncontested guardianship for the heir: a minor guardianship for an heir under 18, or an adult guardianship for an adult heir with a disability. You choose minor or adult guardianship when you check out. If either case becomes contested, a separate written contested-matter scope applies.',
    includes: probateGuardianshipIncludes,
    note: probateGuardianshipNote,
    addOns: []
  },
  {
    id: 'probate-reopening',
    name: 'Probate Reopening',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Probate Reopening',
    fixedPrice: PROBATE.reopening,
    description: 'Applies when a previously closed probate estate is reopened due to the discovery of additional assets requiring administration. Uncontested matters only; a separate written contested-matter scope applies if a dispute arises.',
    includes: [
      'Motion to Reopen Probate',
      'Attendance at all required court hearings',
      'Reopening and closing of the estate',
      'Assistance with administration of newly discovered assets',
      'Notice to all heirs',
      'Attorney consultations related to the included scope'
    ],
    addOns: []
  },
  {
    id: 'heir-representation',
    name: 'Heir Representation',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Heir Representation',
    fixedPrice: PROBATE.heirRepresentation,
    description: 'Applies to representation of a non-executor / non-administrator heir throughout a probate matter. Does not include contested hearings or motions to contest a will.',
    includes: [
      'Review of all filings and court documentation',
      'Advice and guidance regarding the heir\'s interest and inheritance rights',
      'Filing of claims against the estate, if needed',
      'Attendance at all court hearings on behalf of the heir',
      'Attorney consultations related to the included scope'
    ],
    note: `${usd(PROBATE.heirRepresentation)} per heir`,
    addOns: []
  },
  {
    id: 'partial-probate',
    name: 'Partial Probate',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Partial Probate',
    fixedPrice: PROBATE.partialProbate,
    description: 'Fixed-fee completion of an uncontested estate that has already been opened and requires substitute counsel. The fee covers the remaining routine administration through closing after the firm accepts the file.',
    includes: [
      'Scope of services determined based on the stage of the probate matter and what remains to be completed'
    ],
    addOns: []
  },
  {
    id: 'spousal-representation',
    name: 'Spousal Representation',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Spousal Representation',
    fixedPrice: PROBATE.spousalRepresentation,
    description: 'Applies when representing a spouse who is not the executor or administrator of the estate. Uncontested matters only; a separate written contested-matter scope applies if a dispute arises.',
    includes: [
      'Full legal representation of the spouse throughout probate proceedings',
      'Advice and consultation regarding spousal rights and interests',
      'Filing claims against the estate and, if there is a will, renouncing it to claim the spouse’s share under Illinois law (one third if there are descendants, one half if not)',
      'Without a will, claiming the spouse’s share: one half if there are descendants, the entire estate if not',
      'Attendance at all court hearings on behalf of the spouse',
      'Attorney consultations related to the included scope'
    ],
    addOns: []
  },
  {
    id: 'document-review',
    name: 'Document Review',
    category: 'probate',
    standardizedCaseType: 'Probate',
    standardizedServiceName: 'Document Review',
    fixedPrice: 500,
    description: 'Professional review of probate or legal documents to identify potential issues, ensure legal compliance, and provide recommendations for improvements. For review of estate planning documents, please select DIY Estate Plan Review.',
    includes: [],
    addOns: []
  }
];

export const aLaCarteServices: Service[] = [
  {
    id: 'revocable-living-trust',
    name: 'Revocable Living Trust',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Trust - A La Carte', joint: 'Joint Trust - A La Carte' },
    individualPrice: 2500,
    jointPrice: 3500,
    description: 'A Revocable Living Trust is a legal plan where you put your home, bank accounts, and other property into a trust you control—so you can manage everything like normal while you\'re alive, and when you pass away, the person you picked (your "successor trustee") can transfer or manage those assets for your loved ones without going through probate court. Includes 1 deed transfer to trust and online notarization.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'last-will-testament',
    name: 'Last Will and Testament',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Will - A La Carte', joint: 'Joint Will - A La Carte' },
    individualPrice: 750,
    jointPrice: 1250,
    description: 'A Will is a legal document that says who should inherit your property after you die and who should be in charge of handling your affairs. Joint package includes 2 Wills. Includes online notarization.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'power-of-attorney',
    name: 'Powers of Attorney',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Power of Attorney - A La Carte', joint: 'Joint Power of Attorney - A La Carte' },
    individualPrice: A_LA_CARTE.powersOfAttorneyIndividual,
    jointPrice: A_LA_CARTE.powersOfAttorneyJoint,
    description: 'Powers of Attorney let you choose someone you trust to make financial and/or medical decisions for you if you can\'t. Includes Power of Attorney for Healthcare and Power of Attorney for Property. Joint package includes two of each document. Includes online notarization.',
    includes: []
  },
  {
    id: 'healthcare-directive',
    name: 'Healthcare Directive (Living Will)',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Individual Healthcare Directive - A La Carte',
    fixedPrice: 350,
    description: 'A Healthcare Directive is a document in which you write down your medical wishes and name someone to speak for you, so doctors and loved ones know what you want if you\'re too sick or unable to communicate. Includes online notarization.',
    includes: []
  },
  {
    id: 'quit-claim-deed',
    name: 'Quitclaim Deed',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Quit Claim Deed - A La Carte',
    fixedPrice: A_LA_CARTE.deed,
    description: 'Preparation and recording of a Quitclaim Deed. Commonly used to add or remove a spouse or move a home into a trust. Recording fee included.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'transfer-on-death',
    name: 'Transfer on Death Instrument (TODI)',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Transfer on Death Instrument - A La Carte',
    fixedPrice: A_LA_CARTE.deed,
    description: 'Preparation and recording of a Transfer on Death Instrument for real estate. Allows real estate to transfer to a named beneficiary at death without probate. Recording fee included.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'life-estate-deed',
    name: 'Life Estate Deed',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Life Estate Deed - A La Carte',
    fixedPrice: A_LA_CARTE.deed,
    description: 'Preparation and recording of a Life Estate Deed. Lets you keep the right to live in and control your home for the rest of your life, while naming who will automatically receive the property after you pass away — outside of probate. Recording fee included.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'trust-restatement',
    name: 'Trust Restatement',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Trust Restatement - A La Carte', joint: 'Joint Trust Restatement - A La Carte' },
    individualPrice: 2000,
    jointPrice: 3000,
    description: 'A Trust Restatement rewrites the terms of your existing trust — like changing who inherits, who\'s in charge, or how distributions work — while keeping the same trust name and date. Includes review of all prior estate planning documents and online/mobile notarization.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'will-amendment',
    name: 'Will Amendment',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: { individual: 'Individual Will Amendment - A La Carte', joint: 'Joint Will Amendment - A La Carte' },
    individualPrice: 500,
    jointPrice: 750,
    description: 'Amendment to an existing will. Includes review of the prior will and online notarization.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'special-needs-planning',
    name: 'Special Needs Planning',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Special Needs Planning - Add-On',
    fixedPrice: A_LA_CARTE.specialNeedsPlanning,
    description: 'Can be added to any package or purchased as a standalone à la carte service. Includes one special needs or supplemental needs trust and coordination with the client’s existing plan.',
    includes: [],
    addOns: estatePlanningAddOns
  },
  {
    id: 'estate-tax-planning',
    name: 'Estate Tax Planning (Add-On / À La Carte)',
    category: 'a-la-carte',
    standardizedCaseType: 'Estate Planning',
    standardizedServiceName: 'Estate Tax Planning - Add-On',
    fixedPrice: A_LA_CARTE.estateTaxPlanningAddOn,
    description: 'Can be added to an existing package or estate plan. Includes Federal and Illinois estate-tax planning and one advanced irrevocable trust selected for the approved strategy.',
    includes: [],
    addOns: estatePlanningAddOns
  }
];

export const realEstateServices: Service[] = [
  {
    id: 'bond-in-lieu-of-probate',
    name: 'Bond in Lieu of Probate',
    subtitle: 'When the sole estate asset is real estate',
    category: 'real-estate',
    standardizedCaseType: 'Bond in Lieu of Probate',
    standardizedServiceName: 'Bond in Lieu of Probate',
    fixedPrice: REAL_ESTATE.bondInLieuOfProbate,
    description: 'A limited probate-alternative service for an Illinois estate whose only asset requiring administration is real estate, when all heirs agree on the property’s sale or transfer and the title company and surety approve the bond-in-lieu process. This is not a full probate case.',
    includes: [
      'Review of the deed, ownership, heirs, and estate facts for eligibility',
      'Preparation of the affidavits and title-transfer documents required for the approved bond-in-lieu process',
      'Coordination with the title company and surety provider through the transfer or sale',
      'Attorney consultations related to this limited scope'
    ],
    note: 'The surety bond premium, title-company charges, recording charges imposed by third parties, and contested work are NOT included in the $1,500 fee. If the estate has other assets requiring probate, the heirs disagree, or the title company will not accept this process, a probate engagement may be required.',
    addOns: []
  },
  {
    id: 'residential-closing',
    name: 'Sale Representation',
    subtitle: 'Residential buyer or seller',
    category: 'real-estate',
    standardizedCaseType: 'Real Estate',
    standardizedServiceName: 'Sale Representation',
    fixedPrice: REAL_ESTATE.saleRepresentation,
    description: 'Attorney representation for an Illinois residential buyer, or for a seller who already has a licensed listing agent, with a signed or proposed sale contract. The attorney fee is paid at closing. This service does not include brokerage services, marketing, or third-party closing costs.',
    includes: [
      'Attorney review and negotiation of the sale contract',
      'Title review and ordinary title-clearance coordination',
      'Preparation and review of customary closing documents for the buyer or seller',
      'Review of the settlement statement and closing charges',
      'Closing coordination and attorney representation through closing',
      'Attorney consultations related to the included sale scope'
    ],
    note: 'The $750 fee does not include brokerage services, title-company charges, transfer taxes, recording charges, surveys, inspections, or other third-party closing costs.'
  },
  {
    id: 'fsbo-representation',
    name: 'For Sale By Owner (FSBO) Representation',
    category: 'real-estate',
    standardizedCaseType: 'Real Estate',
    standardizedServiceName: 'For Sale By Owner Representation',
    fixedPrice: REAL_ESTATE.fsboRepresentation,
    subtitle: 'Seller has no listing agent',
    description: 'Expanded attorney representation for an Illinois residential seller who is selling without a listing agent. It includes the legal work in Sale Representation plus preparation or review of the purchase contract and additional transaction coordination. The fee is paid at closing from the seller’s proceeds. The firm does not act as a broker, list or market the property, show the property, locate a buyer, or provide pricing advice.',
    includes: [
      'Preparation or legal review of the residential sale contract',
      'Attorney-review negotiation with the buyer or buyer’s attorney',
      'Title review and ordinary title-clearance coordination',
      'Preparation and review of customary seller closing documents',
      'Review of the settlement statement and seller charges',
      'Closing coordination and attorney representation through closing',
      'Additional transaction coordination ordinarily handled by a listing agent',
      'Attorney consultations related to the included FSBO scope'
    ],
    note: 'Does not include brokerage, marketing, showings, property valuation, inspections, surveys, title-company charges, transfer taxes, recording charges, or other third-party closing costs.'
  }
];

export const trustAdministrationServices: Service[] = [
  {
    id: 'trust-admin-consulting',
    name: 'Trust Administration Consulting',
    subtitle: 'Attorney guidance for individuals serving as trustee',
    category: 'probate',
    standardizedCaseType: 'Trust Administration',
    standardizedServiceName: 'Trust Administration Consulting',
    pricingLabel: `${usd(TRUST_ADMIN.consultingAnnual)} / Year`,
    description: 'Annual legal consulting for an individual trustee, including up to ten attorney hours during the membership year. Illinois Estate Law does not serve as trustee.',
    includes: [
      'Trust Accounting Review and Preparation',
      'Distribution Review and Guidance',
      'Review of Trust Documentation and Beneficiary Rights',
      'Guidance on Trustee Fiduciary Duties under Illinois Law',
      'Correspondence with Beneficiaries of the Trust',
      'Up to ten attorney consultation hours during the year'
    ],
    note: `Flat annual fee of ${usd(TRUST_ADMIN.consultingAnnual)}. Work beyond ten attorney hours requires a separate written engagement. Illinois Estate Law does not serve as trustee.`,
    addOns: []
  },
  {
    id: 'trust-dispute-negotiation',
    name: 'Trust Dispute Negotiation',
    subtitle: 'Demand letters and settlement negotiations, out of court',
    category: 'probate',
    standardizedCaseType: 'Trust Administration',
    standardizedServiceName: 'Trust Dispute Negotiation',
    fixedPrice: TRUST_ADMIN.disputeNegotiation,
    description: 'For a beneficiary or a trustee in a disagreement over a trust. We write to the other side and negotiate for you, for one flat fee.',
    includes: [
      'Review of the trust, its amendments and your documents',
      'Attorney consultation about your rights and options',
      'Demand letters, or responses to letters you receive',
      'Requests for a copy of the trust and an accounting, and review of what comes back',
      'Settlement negotiations with the trustee, beneficiaries and their attorneys',
      'A written settlement agreement if everyone reaches one'
    ],
    note: TRUST_DISPUTE_LIMITS,
    addOns: []
  }
];

export const guardianshipServices: Service[] = [
  {
    id: 'adult-guardianship',
    name: 'Adult Guardianship',
    subtitle: 'Uncontested guardianship of the person and estate',
    category: 'guardianship',
    standardizedCaseType: 'Guardianship',
    standardizedServiceName: 'Adult Guardianship',
    pricingLabel: `${usd(GUARDIANSHIP_RETAINER.adultUncontested)} retainer; hourly billing`,
    requiresConsultation: true,
    description: 'For an adult who can no longer safely make personal, medical, or financial decisions. The firm evaluates the facts and handles the uncontested petition, physician-report coordination, guardian ad litem coordination, and hearing.',
    includes: [
      'Guardianship petition and required court filings',
      'Physician-report and guardian ad litem coordination',
      'Guidance through the hearing and appointment process'
    ],
    note: GUARDIANSHIP_HOURLY_NOTE + ' The retainer is applied to hourly legal work, not a fixed total fee. Rates and anticipated costs are explained before representation begins. Court filing fees, bond premiums and guardian ad litem fees are billed separately. After appointment, Illinois requires an annual report on the ward every year the guardianship continues — $750 each year it is filed.'
  },
  {
    id: 'emergency-temporary-adult-guardianship',
    name: 'Emergency + Full Adult Guardianship',
    subtitle: 'Same-week emergency-motion filing when purchased by Tuesday, plus the full uncontested guardianship case',
    category: 'guardianship',
    standardizedCaseType: 'Guardianship',
    standardizedServiceName: 'Emergency Temporary Adult Guardianship',
    pricingLabel: `${usd(GUARDIANSHIP_RETAINER.adultUncontested)} retainer; hourly billing`,
    requiresConsultation: true,
    description: `For an uncontested adult guardianship requiring immediate, court-ordered temporary authority while the full guardianship petition is pending. ${EMERGENCY_GUARDIANSHIP_FILING_TIMELINE} The court—not the firm—decides whether an emergency exists and when a hearing will occur.`,
    includes: [
      'Everything in the full uncontested adult guardianship package',
      EMERGENCY_GUARDIANSHIP_FILING_TIMELINE,
      'Priority preparation of the proposed temporary order',
      'Preparation for and appearance at one temporary-guardianship hearing',
      'Coordination of notice requirements and supporting documentation'
    ],
    note: `${GUARDIANSHIP_HOURLY_NOTE} The ${usd(GUARDIANSHIP_RETAINER.adultUncontested)} retainer is applied to hourly legal work and is not a fixed total fee. ${EMERGENCY_GUARDIANSHIP_FILING_TIMELINE} Bond premiums and guardian ad litem fees are not included. The court controls the hearing date and whether relief is granted. If the matter becomes contested, the same hourly rates apply.`
  },
  {
    id: 'minor-guardianship',
    name: 'Minor Guardianship',
    subtitle: 'Uncontested guardianship for a child',
    category: 'guardianship',
    standardizedCaseType: 'Guardianship',
    standardizedServiceName: 'Minor Guardianship',
    pricingLabel: `${usd(GUARDIANSHIP_RETAINER.minorUncontested)} retainer; hourly billing`,
    requiresConsultation: true,
    description: 'For a relative or other adult who needs legal authority to care for a minor child when a parent cannot or where a parent consents.',
    includes: [
      'Guardianship petition and required court filings',
      'Notice and hearing preparation',
      'Guidance through appointment and letters of office'
    ],
    note: GUARDIANSHIP_HOURLY_NOTE + ' The retainer is applied to hourly legal work, not a fixed total fee. Rates and anticipated costs are explained before representation begins. Any court filing fees, bond premiums and guardian ad litem fees are billed separately. This service is for uncontested matters. After appointment, the annual report on the ward is $750 each year it is filed.'
  },
  {
    id: 'annual-report-ward',
    name: 'Annual Report on the Ward',
    subtitle: 'Personal annual report preparation and filing',
    category: 'guardianship',
    standardizedCaseType: 'Guardianship',
    standardizedServiceName: 'Annual Report on the Ward',
    fixedPrice: GUARDIANSHIP_COMPLIANCE.annualReportPerson,
    pricingLabel: `${usd(GUARDIANSHIP_COMPLIANCE.annualReportPerson)} / year`,
    requiresConsultation: true,
    description: 'Preparation and filing of the personal annual report on the ward, $750 each year it is filed. Estate accounting is not included in this annual-report fee.',
    includes: [
      'Preparation of the personal annual report on the ward',
      'Filing the personal annual report on the court schedule'
    ]
  },
  {
    id: 'contested-guardianship',
    name: 'Contested Guardianship',
    subtitle: 'Objection, competing petition, or guardian-removal matter',
    category: 'guardianship',
    standardizedCaseType: 'Guardianship',
    standardizedServiceName: 'Contested Guardianship',
    pricingLabel: `${usd(GUARDIANSHIP_RETAINER.contested)} retainer; hourly billing`,
    requiresConsultation: true,
    description: 'For a guardianship matter involving an objection, a competing petition, or a challenge to an existing guardian. These matters require attorney review before engagement.',
    includes: [
      'Attorney review of the dispute and court posture',
      'Clear explanation of the retainer, hourly rates and anticipated next steps'
    ],
    note: `${CONTESTED_GUARDIANSHIP_FEE_NOTE} Court costs and guardian ad litem fees may be billed separately.`
  }
];

/**
 * Small business services (offered again Nov 2026). Prices from lib/pricing.ts
 * BUSINESS: government filing fees included (Mary 2026-11-19). Scope wording
 * follows the portal's service scopes (business-llc-formation, trademark).
 */
export const smallBusinessServices: Service[] = [
  {
    id: 'small-business-package',
    name: 'Small Business Package',
    subtitle: 'LLC, trademark, operating agreement, and EIN',
    category: 'small-business',
    standardizedCaseType: 'Small Business',
    standardizedServiceName: 'Small Business Package',
    fixedPrice: BUSINESS.smallBusinessPackage,
    description: 'Everything to launch a new business for one flat fee: your Illinois LLC, a federal trademark for your business name or logo, an operating agreement, and your EIN (federal tax ID number). The state and USPTO filing fees are included, and it costs less than buying LLC Formation and Trademark Registration separately.',
    includes: [
      'Formation of your Illinois LLC, with the state filing fee included',
      'Federal trademark registration with the USPTO, with the USPTO filing fee included',
      'An operating agreement for your LLC',
      'Your EIN (federal tax ID number) from the IRS',
      'Attorney consultations related to your package'
    ],
    note: 'Registered-agent service, annual reports, business licenses, and tax or accounting advice are not included.'
  },
  {
    id: 'business-essentials',
    name: 'Business Essentials Package',
    subtitle: 'LLC, operating agreement, and EIN',
    category: 'small-business',
    standardizedCaseType: 'Small Business',
    standardizedServiceName: 'Business Essentials Package',
    fixedPrice: BUSINESS.businessEssentials,
    description: 'The basics to set up a new Illinois LLC the right way: formation, an operating agreement, and your EIN (federal tax ID number), for one flat fee with the state filing fee included.',
    includes: [
      'Formation of your Illinois LLC, with the state filing fee included',
      'An operating agreement for your LLC',
      'Your EIN (federal tax ID number) from the IRS',
      'Attorney consultations related to your package'
    ],
    note: 'Trademark registration, registered-agent service, annual reports, business licenses, and tax or accounting advice are not included.'
  },
  {
    id: 'llc-formation',
    name: 'LLC Formation',
    subtitle: 'Illinois LLC, state filing fee included',
    category: 'small-business',
    standardizedCaseType: 'Small Business',
    standardizedServiceName: 'LLC Formation',
    fixedPrice: BUSINESS.llcFormation,
    description: 'Formation of a new Illinois limited liability company for your business, rental property, or investment. The Illinois Secretary of State filing fee is included in the flat fee.',
    includes: [
      'Review of your proposed LLC name, business address, owners, management structure, and registered agent',
      'Preparation and filing of your LLC formation documents with the Illinois Secretary of State',
      'The state filing fee, included in the flat fee',
      'Delivery of your filed formation records',
      'Attorney consultations related to your LLC formation'
    ],
    note: 'An EIN, operating agreement, registered-agent service, annual reports, business licenses, and tax or accounting advice are not included.'
  },
  {
    id: 'trademark-registration',
    name: 'Trademark Registration',
    subtitle: 'Federal application, USPTO filing fee included',
    category: 'small-business',
    standardizedCaseType: 'Small Business',
    standardizedServiceName: 'Trademark Registration',
    fixedPrice: BUSINESS.trademarkRegistration,
    description: 'Federal trademark protection for your business name, logo, or slogan, from the search for conflicting marks through registration with the U.S. Patent and Trademark Office (USPTO).',
    includes: [
      'A search for conflicting marks before we file',
      'Preparation and filing of your federal trademark application with the USPTO',
      'The USPTO filing fee, included in the flat fee',
      'Following your application through review, publication, and registration',
      'Attorney consultations related to your application'
    ]
  }
];

export const allServices = [
  ...estatePlanningPackages,
  ...probatePackages,
  ...trustAdministrationServices,
  ...aLaCarteServices,
  ...realEstateServices,
  ...guardianshipServices,
  ...smallBusinessServices
];

