'use client';

import { useState } from 'react';
import { A_LA_CARTE, CONTESTED_PROBATE_FEE_NOTE, ESTATE_PLANNING, PROBATE, REAL_ESTATE, TRUST_ADMIN, TRUST_DISPUTE_LIMITS, usd, LITIGATION_OF_ESTATE_FEE_NOTE } from '@/lib/pricing';
import { ChevronDown } from 'lucide-react';
interface DisplayService {
  id: string;
  name: string;
  subtitle?: string;
  category: string;
  individualPrice?: number;
  jointPrice?: number;
  fixedPrice?: number;
  pricingLabel?: string;
  requiresConsultation?: boolean;
  description: string;
  includes: string[];
  note?: string;
}

interface CategorizedServicesProps {
  onSelectService: (service: DisplayService) => void;
  expandedDescriptions: Set<string>;
  toggleDescription: (serviceId: string, e: React.MouseEvent) => void;
}

interface ServiceCategory {
  id: string;
  name: string;
  packages: DisplayService[];
  aLaCarte: DisplayService[];
  addOns: DisplayService[];
}

export function CategorizedServices({
  onSelectService,
  expandedDescriptions,
  toggleDescription
}: CategorizedServicesProps) {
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

  const renderServiceCard = (service: DisplayService) => {
    const hasMultiplePrices = service.individualPrice && service.jointPrice;
    const isExpanded = expandedDescriptions.has(service.id);

    return (
      <div
        key={service.id}
        className="bg-gradient-to-br from-[#33414E] to-[#4A708B] rounded-[10px] p-6 hover:shadow-lg transition-shadow"
      >
        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[24px] text-[#fefefe]">
          {service.name}
        </h3>
        {service.subtitle && (
          <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] text-[#f3f3f3] mt-1">
            {service.subtitle}
          </p>
        )}
        <p className="font-['Plus_Jakarta_Sans'] font-semibold text-[20px] text-[#fefefe] mb-4 mt-4">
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
          <div className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] text-[#f3f3f3] mb-4">
            <p>
              <span className="underline">Includes</span>: {service.includes.join(', ')}
            </p>
          </div>
        )}
        {service.description && (
          <div className="mb-4">
            {isExpanded && (
              <p className="font-['Plus_Jakarta_Sans'] font-normal text-[16px] text-[#f3f3f3] mb-3 leading-relaxed">
                {service.description}
              </p>
            )}
            <button
              onClick={(e) => toggleDescription(service.id, e)}
              className="font-['Plus_Jakarta_Sans'] text-[14px] text-[#fefefe] underline hover:text-gray-200 transition-colors"
            >
              {isExpanded ? 'Show Less' : 'More Info'}
            </button>
          </div>
        )}
        <button
          className="w-full mt-4 bg-white text-[#2d3e50] hover:bg-gray-100 font-['Plus_Jakarta_Sans'] font-bold py-3 px-6 rounded-md transition-colors"
          onClick={() => onSelectService(service)}
        >
          Select This Service
        </button>
      </div>
    );
  };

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
    'Obtaining Tax Transcripts',
    'Final Tax Returns (if required)',
    'Transfer of Real Estate via Deed, if necessary (includes all recording fees)',
    'Attorney consultations related to the included scope'
  ];

  const categories: ServiceCategory[] = [
    {
      id: 'estate-planning',
      name: 'Estate Planning',
      packages: [
        {
          id: 'trust-package',
          name: 'Trust Package',
          category: 'estate-planning',
          individualPrice: 3500,
          jointPrice: 5000,
          description: 'Comprehensive trust-based estate plan. Joint package includes two complete sets of all documents. Trust may be joint, individual, or one of each.',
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
          id: 'probate-avoidance-package',
          name: 'Probate Avoidance Package',
          category: 'estate-planning',
          individualPrice: 1750,
          jointPrice: 2250,
          description: 'Essential documents to avoid probate. Joint package includes two complete sets of all documents.',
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
          id: 'will-package',
          name: 'Will Package',
          category: 'estate-planning',
          individualPrice: 1250,
          jointPrice: 1750,
          description: 'Complete will-based estate plan. Joint package includes two complete sets of all documents.',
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
          id: 'diy-estate-plan-review',
          name: 'DIY Estate Plan Review',
          category: 'estate-planning',
          individualPrice: ESTATE_PLANNING.diyReviewIndividual,
          jointPrice: ESTATE_PLANNING.diyReviewJoint,
          description: 'Professional review of existing estate planning documents. Joint covers up to 5 documents per person.',
          includes: [
            'Comprehensive review and redlining of previously drafted estate planning documents (up to 5 documents)',
            '1-Hour Attorney Review Session'
          ]
        },
        {
          id: 'estate-tax-planning-package',
          name: 'Estate Tax Planning Package',
          category: 'estate-planning',
          individualPrice: ESTATE_PLANNING.estateTaxPackageIndividual,
          jointPrice: ESTATE_PLANNING.estateTaxPackageJoint,
          description: `Fixed-fee Federal and Illinois estate-tax planning. Includes one advanced irrevocable trust; each additional advanced trust is ${usd(ESTATE_PLANNING.irrevocableTrust)}.`,
          includes: [
            'All documents included in the Trust Package',
            'Federal & Illinois Estate Tax Planning',
            'One advanced irrevocable trust selected for the approved planning strategy'
          ]
        },
        {
          id: 'annual-review-membership',
          name: 'Annual Review Membership',
          category: 'estate-planning',
          fixedPrice: ESTATE_PLANNING.annualReviewMembership,
          description: 'One year of plan-maintenance support with a defined amendment allowance.',
          includes: [
            'Annual attorney review meeting',
            'One limited trust amendment each year, notarization included',
            'Priority scheduling and document storage'
          ],
          note: 'New planning strategies or replacement documents require a separate fixed-fee service.'
        }
      ],
      aLaCarte: [
        {
          id: 'revocable-living-trust',
          name: 'Revocable Living Trust',
          category: 'a-la-carte',
          individualPrice: 2500,
          jointPrice: 3500,
          description: 'A Revocable Living Trust is a legal plan where you put your home, bank accounts, and other property into a trust you control. Includes 1 deed transfer to trust and online notarization.',
          includes: []
        },
        {
          id: 'last-will-testament',
          name: 'Last Will and Testament',
          category: 'a-la-carte',
          individualPrice: 750,
          jointPrice: 1250,
          description: 'A Will is a legal document that says who should inherit your property after you die. Joint includes 2 Wills. Includes online notarization.',
          includes: []
        },
        {
          id: 'power-of-attorney',
          name: 'Powers of Attorney',
          category: 'a-la-carte',
          individualPrice: A_LA_CARTE.powersOfAttorneyIndividual,
          jointPrice: A_LA_CARTE.powersOfAttorneyJoint,
          description: 'Includes Power of Attorney for Healthcare and Power of Attorney for Property. Joint includes two of each document. Includes online notarization.',
          includes: []
        },
        {
          id: 'healthcare-directive',
          name: 'Healthcare Directive (Living Will)',
          category: 'a-la-carte',
          fixedPrice: 350,
          description: 'A Healthcare Directive records your medical wishes and names someone to speak for you. Includes online notarization.',
          includes: []
        },
        {
          id: 'trust-restatement',
          name: 'Trust Restatement',
          category: 'a-la-carte',
          individualPrice: 2000,
          jointPrice: 3000,
          description: 'Rewrites the terms of your existing trust while keeping the same trust name and date. Includes review of all prior estate planning documents and online/mobile notarization.',
          includes: []
        },
        {
          id: 'will-amendment',
          name: 'Will Amendment',
          category: 'a-la-carte',
          individualPrice: 500,
          jointPrice: 750,
          description: 'Amendment to an existing will. Includes review of the prior will and online notarization.',
          includes: []
        },
        {
          id: 'medicaid-asset-protection-trust',
          name: 'Medicaid Asset Protection Trust',
          category: 'a-la-carte',
          individualPrice: ESTATE_PLANNING.medicaidAssetProtectionTrust,
          jointPrice: ESTATE_PLANNING.medicaidAssetProtectionTrustJoint,
          description: 'Standalone advance long-term-care planning with a custom Illinois Medicaid Asset Protection Trust, five-year look-back analysis, a written funding plan, and one recorded Illinois deed.',
          includes: [
            'Custom Illinois Medicaid Asset Protection Trust',
            'Five-year look-back, asset, and family review',
            'One Illinois deed to the trust, including recording fees',
            'Written trust-funding plan',
            'Attorney consultations related to the included scope'
          ]
        },
        {
          id: 'irrevocable-life-insurance-trust',
          name: 'Irrevocable Life Insurance Trust (ILIT)',
          category: 'a-la-carte',
          fixedPrice: ESTATE_PLANNING.irrevocableLifeInsuranceTrust,
          description: 'Standalone life-insurance and estate-tax planning trust with policy-ownership guidance and first-year Crummey-notice administration guidance.',
          includes: [
            'Custom Illinois Irrevocable Life Insurance Trust',
            'Policy ownership and beneficiary review',
            'Policy assignment or new-policy ownership guidance',
            'Crummey notice forms and first-year administration guidance',
            'Attorney consultations related to the included scope'
          ]
        }
      ],
      addOns: [
        {
          id: 'special-needs-planning',
          name: 'Special Needs Planning',
          category: 'a-la-carte',
          fixedPrice: A_LA_CARTE.specialNeedsPlanning,
          description: 'One custom special needs or supplemental needs trust with coordination to the client’s existing plan. Available as an add-on or standalone service.',
          includes: []
        },
        {
          id: 'estate-tax-planning',
          name: 'Estate Tax Planning (Add-On)',
          category: 'a-la-carte',
          fixedPrice: A_LA_CARTE.estateTaxPlanningAddOn,
          description: 'Can be added to an existing package or estate plan. Includes Federal and Illinois estate-tax planning and one advanced irrevocable trust.',
          includes: []
        }
      ]
    },
    {
      id: 'probate',
      name: 'Probate',
      packages: [
        {
          id: 'standard-probate',
          name: 'Standard Probate',
          subtitle: 'Uncontested estates of any size',
          category: 'probate',
          fixedPrice: PROBATE.standard,
          description: 'Full uncontested probate administration from opening through closing for an estate of any size. A separate written contested-matter scope applies if a dispute arises.',
          includes: probateIncludes,
          note: 'Uncontested matters only. Surety bond premium, if required, is paid directly to the bond provider and is NOT included in the flat fee. Estate tax returns are not included; an accountant prepares them separately.'
        },
        {
          id: 'contested-probate',
          name: 'Contested Probate',
          subtitle: 'Includes negotiation, collaboration and settlement discussions',
          category: 'probate',
          fixedPrice: PROBATE.contestedProbateFlatFee,
          description: `Full probate administration from opening through closing when heirs or other parties disagree. ${CONTESTED_PROBATE_FEE_NOTE}`,
          includes: ['Negotiation, collaboration and settlement discussions with heirs, other parties and their attorneys', ...probateIncludes],
          note: 'Surety bond premium, if required, is paid directly to the bond provider and is NOT included in the flat fee.'
        },
        {
          id: 'litigation-of-estate',
          name: 'Litigation of Estate',
          subtitle: 'Consultation required',
          category: 'probate',
          pricingLabel: 'Varies',
          requiresConsultation: true,
          description: `For a will contest, disputed heirship, or another estate dispute that has to be litigated. ${LITIGATION_OF_ESTATE_FEE_NOTE}`,
          includes: [
            'Attorney representation in the estate litigation described in your written quote',
            'Pleadings, motions and court appearances in the quoted scope',
            'Negotiation with heirs, other parties and their attorneys'
          ]
        },
        {
          id: 'probate-reopening',
          name: 'Probate Reopening',
          category: 'probate',
          fixedPrice: 2500,
          description: 'Applies when a previously closed probate estate is reopened due to newly discovered assets requiring administration.',
          includes: [
            'Motion to Reopen Probate',
            'Attendance at all required court hearings',
            'Reopening and closing of the estate',
            'Assistance with administration of newly discovered assets',
            'Notice to all heirs',
            'Attorney consultations related to the included scope'
          ]
        },
        {
          id: 'heir-representation',
          name: 'Heir Representation',
          category: 'probate',
          fixedPrice: PROBATE.heirRepresentation,
          description: 'Representation of a non-executor / non-administrator heir throughout a probate matter. Does not include contested hearings or motions to contest a will.',
          includes: [
            'Review of all filings and court documentation',
            'Advice and guidance regarding the heir\'s interest and inheritance rights',
            'Filing of claims against the estate, if needed',
            'Attendance at all court hearings on behalf of the heir',
            'Attorney consultations related to the included scope'
          ],
          note: `${usd(PROBATE.heirRepresentation)} per heir`
        },
        {
          id: 'partial-probate',
          name: 'Partial Probate',
          category: 'probate',
          fixedPrice: PROBATE.partialProbate,
          description: 'Fixed-fee completion of an accepted uncontested estate that has already been opened and requires substitute counsel.',
          includes: [
            'Scope of services determined based on the stage of the probate matter and what remains to be completed'
          ]
        },
        {
          id: 'spousal-representation',
          name: 'Spousal Representation',
          category: 'probate',
          fixedPrice: PROBATE.spousalRepresentation,
          description: 'Applies when representing a spouse who is not the executor or administrator of the estate. Uncontested matters only.',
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
          id: 'trust-admin-consulting',
          name: 'Trust Administration Consulting',
          subtitle: 'Attorney guidance for individuals serving as trustee',
          category: 'probate',
          pricingLabel: `${usd(TRUST_ADMIN.consultingAnnual)} / Year`,
          description: 'Annual legal consulting for an individual trustee, including up to ten attorney hours. Illinois Estate Law does not serve as trustee.',
          includes: [
            'Trust Accounting Review and Preparation',
            'Distribution Review and Guidance',
            'Review of Trust Documentation and Beneficiary Rights',
            'Guidance on Trustee Fiduciary Duties under Illinois Law',
            'Correspondence with Beneficiaries of the Trust',
            'Up to ten attorney consultation hours during the year'
          ],
          note: `Flat annual fee of ${usd(TRUST_ADMIN.consultingAnnual)}. Work beyond ten attorney hours requires a separate written engagement.`
        },
        {
          id: 'trust-dispute-negotiation',
          name: 'Trust Dispute Negotiation',
          subtitle: 'Demand letters and settlement negotiations, out of court',
          category: 'probate',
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
          id: 'deed-transfer-to-trust',
          name: 'Additional Deed Transfer to Trust',
          category: 'a-la-carte',
          fixedPrice: A_LA_CARTE.deed,
          description: 'For transferring additional properties into an existing or newly created trust. We draft and record the deed. May be added to any package or trust service.',
          includes: []
        },
        {
          id: 'quit-claim-deed',
          name: 'Quitclaim Deed',
          category: 'a-la-carte',
          fixedPrice: A_LA_CARTE.deed,
          description: 'Preparation and recording of a Quitclaim Deed.',
          includes: []
        },
        {
          id: 'transfer-on-death',
          name: 'Transfer on Death Instrument (TODI)',
          category: 'a-la-carte',
          fixedPrice: A_LA_CARTE.deed,
          description: 'Preparation and recording of a Transfer on Death Instrument for real estate.',
          includes: []
        },
        {
          id: 'life-estate-deed',
          name: 'Life Estate Deed',
          category: 'a-la-carte',
          fixedPrice: A_LA_CARTE.deed,
          description: 'Preparation and recording of a Life Estate Deed.',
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
          id: 'bond-in-lieu-of-probate',
          name: 'Bond in Lieu of Probate',
          subtitle: 'When the sole estate asset is real estate',
          category: 'real-estate',
          fixedPrice: REAL_ESTATE.bondInLieuOfProbate,
          description: 'A limited probate-alternative service for an estate whose only asset requiring administration is Illinois real estate, when all heirs agree and the title company and surety approve the process. This is not full probate.',
          includes: [
            'Eligibility, ownership, and heir review',
            'Affidavits and title-transfer documents for the approved process',
            'Title-company and surety coordination',
            'Attorney consultations for this limited scope'
          ],
          note: 'Surety premiums, third-party charges, and contested work are not included. A probate engagement may be required if the matter does not qualify.'
        },
        {
          id: 'residential-closing',
          name: 'Sale Representation',
          subtitle: 'Residential buyer or seller',
          category: 'real-estate',
          fixedPrice: REAL_ESTATE.saleRepresentation,
          description: 'Attorney representation for an Illinois residential buyer or seller from contract through closing. The fee is paid at closing. Brokerage services and third-party closing costs are not included.',
          includes: [
            'Sale-contract review and attorney-review negotiation',
            'Title review and ordinary clearance coordination',
            'Customary closing documents for your side of the sale',
            'Settlement-statement review',
            'Closing coordination and representation',
            'Attorney consultations for the included sale scope'
          ]
        },
        {
          id: 'fsbo-representation',
          name: 'For Sale By Owner (FSBO) Representation',
          subtitle: 'Seller has no listing agent',
          category: 'real-estate',
          fixedPrice: REAL_ESTATE.fsboRepresentation,
          description: 'Expanded representation for an Illinois residential seller without a listing agent. Includes the legal work in Sale Representation plus contract preparation or review and additional transaction coordination. We do not provide brokerage or marketing services.',
          includes: [
            'Residential sale-contract preparation or review',
            'Attorney-review negotiation',
            'Title review and ordinary clearance coordination',
            'Customary seller closing documents',
            'Settlement-statement and seller-charge review',
            'Closing coordination and representation',
            'Additional transaction coordination ordinarily handled by a listing agent',
            'Attorney consultations for the included FSBO scope'
          ]
        }
      ],
      aLaCarte: [],
      addOns: []
    },
  ];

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
              <div className="p-6 bg-[#f8f9fa]">
                {category.packages.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[24px] text-[#2d3e50] mb-4">
                      Packages
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                      {category.packages.map(renderServiceCard)}
                    </div>
                    {category.id === 'probate' && (
                      <div className="mt-6 bg-[#33414E]/5 border border-[#33414E]/20 rounded-lg p-5">
                        <p className="font-['Plus_Jakarta_Sans'] text-[15px] text-[#33414E]">
                          <strong>Wrongful Death Cases:</strong> Ask us about our special wrongful death attorney referral pricing.
                          Call <a href="tel:3123730731" className="text-[#4A708B] underline hover:text-[#33414E] transition-colors">(312) 373-0731</a> for details.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {category.aLaCarte.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[24px] text-[#2d3e50] mb-4">
                      A La Carte Services
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                      {category.aLaCarte.map(renderServiceCard)}
                    </div>
                  </div>
                )}

                {category.addOns.length > 0 && (
                  <div>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[24px] text-[#2d3e50] mb-4">
                      Add-Ons
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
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

