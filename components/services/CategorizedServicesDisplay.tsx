'use client';

import { useState } from 'react';
import { A_LA_CARTE, CONTESTED_PROBATE_FEE_NOTE, ESTATE_PLANNING, PROBATE, REAL_ESTATE, TRUST_ADMIN, TRUST_DISPUTE_LIMITS, usd, LITIGATION_OF_ESTATE_FEE_NOTE } from '@/lib/pricing';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { probatePackages, smallBusinessServices } from '@/lib/services-data';

export interface Service {
  name: string;
  subtitle?: string;
  individualPrice?: number;
  jointPrice?: number;
  fixedPrice?: number;
  pricingLabel?: string;
  includes: string[];
  note?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  packages: Service[];
  aLaCarte: Service[];
  addOns: Service[];
}

// Probate + Guardianship reads its card straight from lib/services-data.ts so the
// two copies cannot drift apart.
const probateGuardianship = probatePackages.find((s) => s.id === 'probate-guardianship')!;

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

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'estate-planning',
    name: 'Estate Planning',
    packages: [
      {
        name: 'Trust Package',
        individualPrice: 3500,
        jointPrice: 5000,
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
        ]
      },
      {
        name: 'Probate Avoidance Package',
        individualPrice: 1750,
        jointPrice: 2250,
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
        ]
      },
      {
        name: 'Will Package',
        individualPrice: 1250,
        jointPrice: 1750,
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
        ]
      },
      {
        name: 'DIY Estate Plan Review',
        individualPrice: ESTATE_PLANNING.diyReviewIndividual,
        jointPrice: ESTATE_PLANNING.diyReviewJoint,
        includes: [
          'Comprehensive review and redlining of previously drafted estate planning documents (up to 5 documents)',
          '1-Hour Attorney Review Session'
        ]
      },
      {
        name: 'Estate Tax Planning Package',
        individualPrice: ESTATE_PLANNING.estateTaxPackageIndividual,
        jointPrice: ESTATE_PLANNING.estateTaxPackageJoint,
        includes: [
          'All documents included in the Trust Package',
          'Federal & Illinois Estate Tax Planning',
          'One advanced irrevocable trust selected for the approved planning strategy'
        ],
        note: `Fixed fee includes one advanced irrevocable trust. Each additional advanced trust is ${usd(ESTATE_PLANNING.irrevocableTrust)}.`
      },
      {
        name: 'Medicaid Asset Protection Trust Package',
        subtitle: 'A complete estate plan built around a Medicaid Asset Protection Trust',
        individualPrice: ESTATE_PLANNING.maptPackageIndividual,
        jointPrice: ESTATE_PLANNING.maptPackageJoint,
        includes: [
          'Custom Illinois Medicaid Asset Protection Trust in place of the revocable trust',
          'Will, financial and healthcare powers of attorney, living will, HIPAA authorization, and personal property memorandum',
          'One Illinois deed to the trust, including recording fees (one property total for a couple)',
          'Customized Trust Funding Guide and Trustee Guide',
          'Online or Mobile Notarization',
          'Physical & Digital Estate Planning Portfolio',
          'Client Portal Access',
          'Attorney consultations related to the included scope'
        ],
        note: 'Advance Medicaid planning only. Couples may choose one joint MAPT or two individual MAPTs. Medicaid applications, crisis planning, additional deeds, tax returns, and appraisals are separate.'
      },
      {
        name: 'Annual Review Membership',
        fixedPrice: ESTATE_PLANNING.annualReviewMembership,
        includes: [
          'Annual attorney review meeting',
          'One limited trust amendment each year, notarization included',
          'Priority scheduling and document storage'
        ],
        note: 'Covers one membership year. New planning strategies or replacement documents require a separate fixed-fee service.'
      }
    ],
    aLaCarte: [
      {
        name: 'Revocable Living Trust',
        individualPrice: 2500,
        jointPrice: 3500,
        includes: []
      },
      {
        name: 'Last Will and Testament',
        individualPrice: 750,
        jointPrice: 1250,
        includes: []
      },
      {
        name: 'Powers of Attorney',
        note: 'Power of Attorney for Healthcare & Power of Attorney for Property. Joint includes two of each.',
        individualPrice: A_LA_CARTE.powersOfAttorneyIndividual,
        jointPrice: A_LA_CARTE.powersOfAttorneyJoint,
        includes: []
      },
      {
        name: 'Healthcare Directive (Living Will)',
        fixedPrice: 350,
        includes: []
      },
      {
        name: 'Trust Restatement',
        individualPrice: 2000,
        jointPrice: 3000,
        includes: []
      },
      {
        name: 'Will Amendment',
        individualPrice: 500,
        jointPrice: 750,
        includes: []
      },
      {
        name: 'Medicaid Asset Protection Trust',
        subtitle: 'Standalone long-term-care asset-protection planning',
        individualPrice: ESTATE_PLANNING.medicaidAssetProtectionTrust,
        jointPrice: ESTATE_PLANNING.medicaidAssetProtectionTrustJoint,
        includes: [
          'Five-year look-back, asset, family, and long-term-care planning review',
          'Custom Illinois Medicaid Asset Protection Trust',
          'Trustee, beneficiary, retained-rights, and distribution design',
          'Written trust-funding plan',
          'One Illinois deed to the trust, including recording fees',
          'Coordination with financial and tax professionals as needed'
        ],
        note: 'Standalone service; no base estate plan is required. Medicaid applications, crisis planning for care expected within five years, tax returns, appraisals, financial advice, and additional deeds are separate.'
      },
      {
        name: 'Irrevocable Life Insurance Trust (ILIT)',
        subtitle: 'Standalone life-insurance and estate-tax planning trust',
        fixedPrice: ESTATE_PLANNING.irrevocableLifeInsuranceTrust,
        includes: [
          'Estate-tax, policy, ownership, beneficiary, and family-goal review',
          'Custom Illinois Irrevocable Life Insurance Trust',
          'Trustee, beneficiary, distribution, and withdrawal-right provisions',
          'Policy assignment or new-policy ownership guidance',
          'Crummey withdrawal-notice forms and first-year administration guidance',
          'Coordination with insurance and tax professionals as needed'
        ],
        note: 'Standalone service; no base estate plan is required. Insurance products and premiums, trustee services, ongoing annual notices or administration, valuations, and tax returns are separate.'
      }
    ],
    addOns: [
      {
        name: 'Special Needs Planning',
        fixedPrice: A_LA_CARTE.specialNeedsPlanning,
        includes: []
      },
      {
        name: 'Estate Tax Planning (Add-On)',
        fixedPrice: A_LA_CARTE.estateTaxPlanningAddOn,
        includes: []
      }
    ]
  },
  {
    id: 'probate',
    name: 'Probate',
    packages: [
      {
        name: 'Small Estate Administration',
        subtitle: 'Small Estate Affidavit and Attorney Letter of Direction — no probate case opened',
        fixedPrice: 1000,
        includes: [
          'Small Estate Affidavit',
          'Attorney Letter of Direction',
          'Asset Search'
        ],
        note: 'This is not a probate court filing. If an institution refuses the affidavit and requires Letters of Office, the matter becomes a Standard Probate and is quoted separately.'
      },
      {
        name: 'Standard Probate',
        subtitle: 'Uncontested estates of any size',
        fixedPrice: PROBATE.standard,
        includes: probateIncludes,
        note: 'Uncontested matters only. Surety bond premium, if required, is paid directly to the bond provider and is NOT included in the flat fee. Estate tax returns are not included; an accountant prepares them separately.'
      },
      {
        name: probateGuardianship.name,
        subtitle: probateGuardianship.subtitle,
        fixedPrice: probateGuardianship.fixedPrice,
        includes: probateGuardianship.includes,
        note: probateGuardianship.note
      },
      {
        name: 'Contested Probate',
        subtitle: 'Includes negotiation, collaboration and settlement discussions',
        fixedPrice: PROBATE.contestedProbateFlatFee,
        includes: ['Negotiation, collaboration and settlement discussions with heirs, other parties and their attorneys', ...probateIncludes],
        note: CONTESTED_PROBATE_FEE_NOTE
      },
      {
        name: 'Litigation of Estate',
        subtitle: 'Consultation required',
        pricingLabel: 'Varies',
        includes: [
          'Attorney representation in the estate litigation described in your written quote',
          'Pleadings, motions and court appearances in the quoted scope',
          'Negotiation with heirs, other parties and their attorneys'
        ],
        note: LITIGATION_OF_ESTATE_FEE_NOTE
      },
      {
        name: 'Probate Reopening',
        fixedPrice: 2500,
        includes: [
          'Motion to Reopen Probate',
          'Attendance at all required court hearings',
          'Reopening and closing of the estate',
          'Assistance with administration of newly discovered assets',
          'Notice to all heirs',
          'Attorney consultations related to the included scope'
        ],
        note: 'Applies when a previously closed probate estate is reopened due to newly discovered assets.'
      },
      {
        name: 'Heir Representation',
        fixedPrice: PROBATE.heirRepresentation,
        includes: [
          'Review of all filings and court documentation',
          'Advice and guidance regarding the heir\'s interest and inheritance rights',
          'Filing of claims against the estate, if needed',
          'Attendance at all court hearings on behalf of the heir',
          'Attorney consultations related to the included scope'
        ],
        note: `${usd(PROBATE.heirRepresentation)} per heir. Does not include contested hearings or motions to contest a will.`
      },
      {
        name: 'Partial Probate',
        fixedPrice: PROBATE.partialProbate,
        includes: [
          'Scope of services determined based on the stage of the probate matter and what remains to be completed'
        ],
        note: 'Fixed fee for accepted uncontested substitute-counsel matters through routine closing.'
      },
      {
        name: 'Spousal Representation',
        fixedPrice: PROBATE.spousalRepresentation,
        includes: [
          'Full legal representation of the spouse throughout probate proceedings',
          'Advice and consultation regarding spousal rights and interests',
          'Filing claims against the estate and, if there is a will, renouncing it to claim the spouse’s share under Illinois law (one third if there are descendants, one half if not)',
          'Without a will, claiming the spouse’s share: one half if there are descendants, the entire estate if not',
          'Attendance at all court hearings on behalf of the spouse',
          'Attorney consultations related to the included scope'
        ]
      }
    ],
    aLaCarte: [],
    addOns: []
  },
  {
    id: 'trust-administration',
    name: 'Trust Administration',
    packages: [
      {
        name: 'Trust Administration Consulting',
        subtitle: 'Attorney guidance for individuals serving as trustee',
        pricingLabel: `${usd(TRUST_ADMIN.consultingAnnual)} / Year`,
        includes: [
          'Trust Accounting Review and Preparation',
          'Distribution Review and Guidance',
          'Review of Trust Documentation and Beneficiary Rights',
          'Guidance on Trustee Fiduciary Duties under Illinois Law',
          'Correspondence with Beneficiaries of the Trust',
          'Up to ten attorney consultation hours during the year'
        ],
        note: `Flat annual fee of ${usd(TRUST_ADMIN.consultingAnnual)}. Work beyond ten attorney hours requires a separate written engagement. Illinois Estate Law does not serve as trustee.`
      },
      {
        name: 'Trust Dispute Negotiation',
        subtitle: 'Demand letters and settlement negotiations, out of court',
        fixedPrice: TRUST_ADMIN.disputeNegotiation,
        includes: [
          'Review of the trust, its amendments and your documents',
          'Attorney consultation about your rights and options',
          'Demand letters, or responses to letters you receive',
          'Requests for a copy of the trust and an accounting, and review of what comes back',
          'Settlement negotiations with the trustee, beneficiaries and their attorneys',
          'A written settlement agreement if everyone reaches one'
        ],
        note: TRUST_DISPUTE_LIMITS
      }
    ],
    aLaCarte: [],
    addOns: []
  },
  {
    id: 'deeds',
    name: 'Deed Services',
    packages: [],
    aLaCarte: [
      {
        name: 'Additional Deed Transfer to Trust',
        fixedPrice: A_LA_CARTE.deed,
        note: 'Per deed, recording fee included. For funding multiple properties into an existing or newly created trust.',
        includes: []
      },
      {
        name: 'Quitclaim Deed',
        fixedPrice: A_LA_CARTE.deed,
        note: 'Recording fee included.',
        includes: []
      },
      {
        name: 'Transfer on Death Instrument (TODI)',
        fixedPrice: A_LA_CARTE.deed,
        note: 'Recording fee included.',
        includes: []
      },
      {
        name: 'Life Estate Deed',
        fixedPrice: A_LA_CARTE.deed,
        note: 'Recording fee included.',
        includes: []
      }
    ],
    addOns: []
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    packages: [
      {
        name: 'Bond in Lieu of Probate',
        subtitle: 'When the sole estate asset is real estate',
        fixedPrice: REAL_ESTATE.bondInLieuOfProbate,
        includes: [
          'Eligibility, ownership, and heir review',
          'Affidavits and title-transfer documents for the approved process',
          'Title-company and surety coordination',
          'Attorney consultations for this limited scope'
        ],
        note: 'For an estate whose only asset requiring administration is Illinois real estate, when all heirs agree and the title company and surety approve the process. Not a full probate. The surety premium, third-party charges, and contested work are not included.'
      },
      {
        name: 'Sale Representation',
        subtitle: 'Residential buyer or seller',
        fixedPrice: REAL_ESTATE.saleRepresentation,
        includes: [
          'Sale-contract review and attorney-review negotiation',
          'Title review and ordinary clearance coordination',
          'Customary closing documents for your side of the sale',
          'Settlement-statement review',
          'Closing coordination and representation',
          'Attorney consultations for the included sale scope'
        ],
        note: 'For an Illinois residential buyer or seller. The $750 attorney fee is paid at closing. Brokerage services and third-party closing costs are not included. A seller without a listing agent uses For Sale By Owner representation.'
      },
      {
        name: 'For Sale By Owner (FSBO) Representation',
        subtitle: 'Seller has no listing agent',
        fixedPrice: REAL_ESTATE.fsboRepresentation,
        includes: [
          'Residential sale-contract preparation or review',
          'Attorney-review negotiation',
          'Title review and ordinary clearance coordination',
          'Customary seller closing documents',
          'Settlement-statement and seller-charge review',
          'Closing coordination and representation',
          'Additional transaction coordination ordinarily handled by a listing agent',
          'Attorney consultations for the included FSBO scope'
        ],
        note: 'The $1,500 attorney fee is paid at closing from sale proceeds. We do not act as a broker, market or show the property, find a buyer, or set the sale price. Third-party closing costs are not included.'
      }
    ],
    aLaCarte: [],
    addOns: []
  },
  {
    id: 'small-business',
    name: 'Small Business',
    // Read straight from lib/services-data.ts so the two copies cannot drift apart.
    packages: smallBusinessServices.map(({ name, subtitle, fixedPrice, includes, note }) => ({ name, subtitle, fixedPrice, includes, note })),
    aLaCarte: [],
    addOns: []
  },
];

/**
 * Single-source price text for a service, mirroring the price shown on each
 * service card in CategorizedServicesDisplay. Used by the quick price list so
 * the two views never drift.
 */
export function getServicePriceText(service: Service): string {
  if (service.pricingLabel) return service.pricingLabel;
  if (service.individualPrice != null && service.jointPrice != null) {
    return `Individual $${service.individualPrice.toLocaleString()} · Joint $${service.jointPrice.toLocaleString()}`;
  }
  if (service.fixedPrice != null) return `$${service.fixedPrice.toLocaleString()}`;
  return '';
}

export function CategorizedServicesDisplay() {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['estate-planning']));

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const renderServiceCard = (service: Service, index: number) => {
    const hasMultiplePrices = service.individualPrice && service.jointPrice;

    return (
      <div
        key={index}
        className="bg-gradient-to-br from-[#33414E] to-[#4A708B] rounded-[10px] p-6 sm:p-4"
      >
        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[24px] text-[#fefefe] sm:text-[20px]">
          {service.name}
        </h3>
        {service.subtitle && (
          <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] text-[#f3f3f3] mt-1">
            {service.subtitle}
          </p>
        )}
        <p className="font-['Plus_Jakarta_Sans'] font-semibold text-[20px] text-[#fefefe] mb-4 mt-4 sm:text-[18px]">
          {service.pricingLabel ? (
            service.pricingLabel
          ) : hasMultiplePrices ? (
            <>
              Individual: ${service.individualPrice?.toLocaleString()}<br />
              Joint: ${service.jointPrice?.toLocaleString()}
            </>
          ) : (
            `$${service.fixedPrice?.toLocaleString()}`
          )}
        </p>
        {service.note && (
          <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] text-[#f3f3f3] italic mb-4">
            {service.note}
          </p>
        )}
        {service.includes.length > 0 && (
          <div className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] text-[#f3f3f3]">
            <p className="mb-3">
              <span className="underline">Includes</span>: {service.includes.join(', ')}
            </p>
          </div>
        )}
      </div>
    );
  };

  const categories = serviceCategories;

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const isExpanded = expandedCategories.has(category.id);
        const hasContent = category.packages.length > 0 || category.aLaCarte.length > 0 || category.addOns.length > 0;

        if (!hasContent) return null;

        return (
          <div key={category.id} className="border border-gray-300 rounded-xl overflow-hidden">
            <button
              onClick={() => toggleCategory(category.id)}
              className="w-full flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#33414E] to-[#4A708B] hover:from-[#4A708B] hover:to-[#33414E] transition-all"
            >
              <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-[32px] text-[#fefefe] sm:text-[24px]">
                {category.name}
              </h2>
              <ChevronDown
                className={`w-8 h-8 text-[#fefefe] flex-shrink-0 transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isExpanded ? 'max-h-[10000px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-6 bg-white">
                {category.packages.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[28px] text-[#2d3e50] mb-4 sm:text-[22px]">
                      Packages
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                      {category.packages.map(renderServiceCard)}
                    </div>
                    {category.id === 'probate' && (
                      <div className="mt-6 bg-[#33414E]/5 border border-[#33414E]/20 rounded-lg p-5">
                        <p className="font-['Plus_Jakarta_Sans'] text-[15px] text-[#33414E]">
                          <strong>Wrongful Death Cases:</strong> Ask us about our special wrongful death attorney referral pricing.{' '}
                          <Link href="/book-consultation/" className="text-[#4A708B] underline hover:text-[#33414E] transition-colors">
                            Schedule a consultation
                          </Link>{' '}
                          or call{' '}
                          <a href="tel:3123730731" className="text-[#4A708B] underline hover:text-[#33414E] transition-colors">
                            (312) 373-0731
                          </a>{' '}
                          for details.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {category.aLaCarte.length > 0 && (
                  <div className={category.addOns.length > 0 ? 'mb-8' : ''}>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[28px] text-[#2d3e50] mb-4 sm:text-[22px]">
                      A La Carte Services
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
                      {category.aLaCarte.map(renderServiceCard)}
                    </div>
                  </div>
                )}

                {category.addOns.length > 0 && (
                  <div>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[28px] text-[#2d3e50] mb-4 sm:text-[22px]">
                      Add-Ons
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
                      {category.addOns.map(renderServiceCard)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

