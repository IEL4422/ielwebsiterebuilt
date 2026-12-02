export interface BlogPost {
  slug: string;
  title: string;
  url: string;
  date: string;
  summary: string;
  excerpt: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-make-a-will-in-illinois',
    title: 'How to Make a Will in Illinois: Step-by-Step Guide',
    url: '/blog/how-to-make-a-will-in-illinois/',
    date: 'Dec 2, 2026',
    summary:
      'Complete step-by-step guide to making a legally valid will in Illinois — the two-witness requirement under 755 ILCS 5/4-3, what to include, how to sign and execute correctly, common mistakes that invalidate a will, and when a revocable living trust makes more sense than a will alone.',
    excerpt:
      'Learn how to make a legally valid will in Illinois — step-by-step, from choosing an executor to signing correctly. Covers witnesses, what to include, and common mistakes to avoid.',
  },
  {
    slug: 'estate-planning-checklist-illinois',
    title: 'Illinois Estate Planning Checklist: Everything You Need in 2026',
    url: '/blog/estate-planning-checklist-illinois/',
    date: 'Nov 25, 2026',
    summary:
      'Complete Illinois estate planning checklist covering the four core documents (will, revocable trust, financial POA, healthcare POA), beneficiary designations, asset titling, guardian nominations, and when to update your plan after major life events.',
    excerpt:
      'Step-by-step Illinois estate planning checklist covering wills, trusts, powers of attorney, beneficiary updates, and more. Know exactly what you need.',
  },
  {
    slug: 'how-to-avoid-probate-illinois',
    title: 'How to Avoid Probate in Illinois: 5 Strategies That Work',
    url: '/blog/how-to-avoid-probate-illinois/',
    date: 'Nov 18, 2026',
    summary:
      'Complete guide to avoiding probate in Illinois — how a funded revocable living trust bypasses the courts, how payable-on-death and transfer-on-death designations work, how the Transfer on Death Instrument (TODI) keeps real estate out of probate, when joint tenancy helps, and how the Small Estate Affidavit applies to small estates.',
    excerpt:
      'Learn five proven strategies to keep your Illinois estate out of probate court — revocable trusts, beneficiary designations, Transfer on Death Instruments, joint tenancy, and the Small Estate Affidavit.',
  },
  {
    slug: 'illinois-advance-directive-living-will',
    title: 'What Is an Advance Directive in Illinois? Living Will & Healthcare Power of Attorney Guide',
    url: '/blog/illinois-advance-directive-living-will/',
    date: 'Nov 11, 2026',
    summary:
      'Complete guide to Illinois advance directives — the Living Will Declaration under 755 ILCS 35, the Healthcare Power of Attorney under 755 ILCS 45, how to execute both documents, what happens without them, when they take effect, and how to integrate them into a complete estate plan.',
    excerpt:
      'Learn what an Illinois advance directive and living will do, how to execute them, who needs them, and how they work alongside your power of attorney for healthcare.',
  },
  {
    slug: 'estate-planning-for-young-families-illinois',
    title: 'Estate Planning for Young Families in Illinois: A Complete Guide for New Parents',
    url: '/blog/estate-planning-for-young-families-illinois/',
    date: 'Nov 4, 2026',
    summary:
      'Complete guide to estate planning for young Illinois families — why parents need a will and guardian designation, how a revocable living trust protects children, what powers of attorney cover during incapacity, how to handle life insurance beneficiary designations, and how to protect inherited assets for minor children.',
    excerpt:
      'Illinois parents: learn what documents you need, how to name a guardian for your children, how to protect inherited assets for minors, and how to get started with an estate plan.',
  },
  {
    slug: 'illinois-small-estate-affidavit-avoid-probate',
    title: 'Illinois Small Estate Affidavit: How to Avoid Probate on Small Estates',
    url: '/blog/illinois-small-estate-affidavit-avoid-probate/',
    date: 'Oct 14, 2026',
    summary:
      'Complete guide to the Illinois Small Estate Affidavit under 755 ILCS 5/25-1 — who qualifies, the $150,000 asset threshold, the 30-day waiting period, what assets can and cannot be collected, the step-by-step process, and the personal liability risks every heir must understand.',
    excerpt:
      'Learn when the Illinois Small Estate Affidavit lets heirs collect assets without probate, who qualifies, what assets it covers, and the personal liability risks involved.',
  },
  {
    slug: 'how-to-update-estate-plan-after-divorce-illinois',
    title: 'How to Update Your Estate Plan After Divorce in Illinois',
    url: '/blog/how-to-update-estate-plan-after-divorce-illinois/',
    date: 'Oct 7, 2026',
    summary:
      'Step-by-step guide to updating your estate plan after an Illinois divorce — what the revocation-by-divorce statute (755 ILCS 5/4-7) automatically changes in your will, what it does not touch (your revocable living trust, beneficiary designations, and powers of attorney), and how to update each document to protect your assets and family.',
    excerpt:
      'Illinois divorce law revokes some will provisions automatically — but your trust, beneficiary designations, and powers of attorney still need to be updated. Learn what to change and in what order.',
  },
  {
    slug: 'how-to-remove-executor-illinois-probate',
    title: 'How to Remove an Executor in Illinois Probate: Grounds, Process, and What to Expect',
    url: '/blog/how-to-remove-executor-illinois-probate/',
    date: 'Sep 30, 2026',
    summary:
      'Complete guide to removing an executor in Illinois probate — the five statutory grounds under 755 ILCS 5/23-2, who has standing to file a removal petition, the step-by-step court process in Cook County, what happens after removal, and alternatives to formal proceedings.',
    excerpt:
      'Learn the legal grounds to remove an executor in Illinois, who can file a removal petition, how the court process works, and what happens once an executor is removed.',
  },
  {
    slug: 'why-review-estate-plan-every-few-years',
    title: 'Why You Should Review Your Illinois Estate Plan Every Few Years',
    url: '/blog/why-review-estate-plan-every-few-years/',
    date: 'Sep 23, 2026',
    summary:
      'Complete guide to reviewing and updating your Illinois estate plan — the life events that trigger an immediate review, financial and legal changes that require updates, how Illinois law handles divorce and death of named parties, and a practical checklist of everything to examine during a review.',
    excerpt:
      'Learn when and why to update your Illinois estate plan, what life events trigger an immediate review, and how outdated documents can leave your family unprotected.',
  },
  {
    slug: 'how-to-transfer-vehicle-after-death-illinois',
    title: 'How to Transfer a Vehicle After Death in Illinois',
    url: '/blog/how-to-transfer-vehicle-after-death-illinois/',
    date: 'Sep 16, 2026',
    summary:
      'Complete guide to transferring a car title after a death in Illinois — when probate is required vs. avoidable, how to use the Affidavit of Heirship for Motor Vehicles (Form VSD 106), how joint tenancy and TOD designations work, the step-by-step Secretary of State title transfer process, and applicable fees and taxes.',
    excerpt:
      "Learn how to transfer a vehicle title after someone dies in Illinois — whether through probate, an Affidavit of Heirship, joint tenancy, or a TOD designation. Step-by-step guide.",
  },
  {
    slug: 'what-is-an-irrevocable-life-insurance-trust-illinois',
    title: 'What Is an Irrevocable Life Insurance Trust (ILIT) in Illinois?',
    url: '/blog/what-is-an-irrevocable-life-insurance-trust-illinois/',
    date: 'Sep 9, 2026',
    summary:
      'Complete guide to irrevocable life insurance trusts in Illinois — how an ILIT removes life insurance from a taxable estate, how Crummey notices work, who should consider one, and how to establish and maintain the trust.',
    excerpt:
      'Learn how an Illinois ILIT removes life insurance from your taxable estate, how Crummey notices work, who needs an ILIT, and how to establish one.',
  },
  {
    slug: 'pet-trusts-illinois',
    title: "Pet Trusts in Illinois: How to Protect Your Animals After You're Gone",
    url: '/blog/pet-trusts-illinois/',
    date: 'Sep 2, 2026',
    summary:
      'Complete guide to Illinois pet trusts under 760 ILCS 3/408 — how to choose a caretaker and trustee, fund the trust, create enforceable care instructions, and protect pets during incapacity or after death.',
    excerpt:
      'Learn how Illinois pet trusts work, how to fund and structure one, who enforces it, and why a will alone cannot protect your animals.',
  },
  {
    slug: 'medicaid-planning-and-estate-planning-illinois',
    title: 'Medicaid Planning and Estate Planning in Illinois: What You Need to Know',
    url: '/blog/medicaid-planning-and-estate-planning-illinois/',
    date: 'Aug 26, 2026',
    summary:
      'Complete guide to coordinating Medicaid planning and estate planning in Illinois — protecting a home and other assets, preparing for long-term care, and understanding eligibility and estate recovery rules.',
    excerpt:
      'Learn how Medicaid planning and estate planning work together in Illinois to protect your home, assets, and family while preparing for long-term care.',
  },
  {
    slug: 'estate-planning-for-unmarried-couples-illinois',
    title: 'Estate Planning for Unmarried Couples in Illinois',
    url: '/blog/estate-planning-for-unmarried-couples-illinois/',
    date: 'Aug 19, 2026',
    summary:
      'Complete guide to estate planning for unmarried couples in Illinois — why Illinois law gives unmarried partners zero automatic inheritance or decision-making rights, the five risks of dying without a plan, and the essential documents (will or revocable living trust, financial and healthcare powers of attorney, advance directive, beneficiary designations, and joint tenancy) that protect each partner legally and financially.',
    excerpt:
      'Unmarried couples in Illinois have no automatic inheritance rights or medical decision-making authority. Learn the essential estate planning documents that protect your partner — and yourself.',
  },
  {
    slug: 'joint-tenancy-vs-tenancy-in-common-illinois',
    title: 'Joint Tenancy vs. Tenancy in Common in Illinois: Which Is Right for You?',
    url: '/blog/joint-tenancy-vs-tenancy-in-common-illinois/',
    date: 'Aug 12, 2026',
    summary:
      "Comprehensive guide to joint tenancy and tenancy in common in Illinois — the four unities required for joint tenancy under 765 ILCS 1005, the right of survivorship, Illinois's default rule (tenancy in common when deed is silent), how each form of co-ownership interacts with revocable living trusts and wills, which structure is right for married couples vs. unmarried partners vs. co-investors, and how to convert between the two forms of ownership.",
    excerpt:
      'Joint tenancy and tenancy in common are not interchangeable. Learn how each works under Illinois law, which is right for your situation, and how property title affects your estate plan.',
  },
  {
    slug: 'illinois-estate-tax-cliff-explained',
    title: 'Illinois Estate Tax Cliff Explained: What It Is and How to Plan Around It',
    url: '/blog/illinois-estate-tax-cliff-explained/',
    date: 'Aug 5, 2026',
    summary:
      "Guide to Illinois's $4 million estate tax exclusion, the interrelated calculation, and source-backed examples. Learn why a $6 million tentative taxable estate produces approximately $456,071 with no taxable gifts and all property allocated to Illinois, and explore planning options for your family.",
    excerpt:
      "Understand Illinois's $4 million estate tax exclusion, how the interrelated calculation works, and why crossing the threshold does not automatically create a six-figure tax bill.",
  },
  {
    slug: 'how-to-handle-deceased-persons-debt-illinois',
    title: "How to Handle a Deceased Person's Debt in Illinois",
    url: '/blog/how-to-handle-deceased-persons-debt-illinois/',
    date: 'Jul 29, 2026',
    summary:
      "Comprehensive guide to handling a deceased person's debt in Illinois — which debts die with the person, which survive and must be addressed through probate, the statutory priority order for paying creditors under 755 ILCS 5/18-10, when heirs are and are not personally liable, how to handle mortgages, credit card debt, medical bills, and student loans, and the duties Illinois executors must fulfill to avoid personal liability.",
    excerpt:
      "When someone dies in Illinois, their debts don't simply disappear. Learn which must be paid from the estate, who is personally responsible, and how executors should handle creditors during probate.",
  },
  {
    slug: 'what-is-a-pour-over-will-illinois',
    title: 'What Is a Pour-Over Will in Illinois?',
    url: '/blog/what-is-a-pour-over-will-illinois/',
    date: 'Jul 22, 2026',
    summary:
      'Complete guide to pour-over wills in Illinois — how they work with revocable living trusts, what happens to assets left outside a trust, why probate may still be required, and why every trust-based estate plan should include one.',
    excerpt:
      'Learn what a pour-over will does in Illinois, how it works alongside a revocable living trust, and why this key document is essential for your estate plan.',
  },
  {
    slug: 'protecting-home-from-medicaid-estate-recovery-illinois',
    title: 'Protecting Your Home from Medicaid Estate Recovery in Illinois',
    url: '/blog/protecting-home-from-medicaid-estate-recovery-illinois/',
    date: 'Jul 15, 2026',
    summary:
      'Complete guide to Illinois Medicaid estate recovery — when the state may seek repayment from an estate, how a family home can be affected, and planning strategies involving trusts, TODIs, and available exemptions.',
    excerpt:
      'Learn how Illinois Medicaid estate recovery works and what steps can help protect your family home, including trusts, TODIs, and advance planning.',
  },
  {
    slug: 'how-guardianship-works-in-illinois',
    title: 'How Guardianship Works in Illinois: The Complete 2026 Guide',
    url: '/blog/how-guardianship-works-in-illinois/',
    date: 'Jul 15, 2026',
    summary:
      'Complete guide to how guardianship works in Illinois — what guardianship is under the Probate Act, who needs a guardian, the difference between guardianship of the person and of the estate, the step-by-step court process (petition, physician\'s report, guardian ad litem, hearing, and Letters of Office), a guardian\'s ongoing annual reporting and accounting duties, and the least-restrictive alternatives that can avoid guardianship altogether.',
    excerpt:
      'Learn how guardianship works in Illinois — who needs one, the step-by-step court process, a guardian\'s duties after appointment, and the planning that can avoid it.',
  },
  {
    slug: 'adult-vs-minor-guardianship-illinois',
    title: 'Adult vs. Minor Guardianship in Illinois: Key Differences Explained',
    url: '/blog/adult-vs-minor-guardianship-illinois/',
    date: 'Jul 14, 2026',
    summary:
      'Clear comparison of adult and minor guardianship in Illinois — two separate proceedings under different statutes and legal standards. Covers what they share, how adult guardianship (Article XIa, disability standard, physician\'s report) differs from minor guardianship (Article XI, best-interest standard, parental consent), how the process and cost structure differ, and which one fits your situation.',
    excerpt:
      'Adult and minor guardianship are two different proceedings in Illinois. Learn how the statutes, standards, process, and costs differ — and which one applies to you.',
  },
  {
    slug: 'guardian-of-the-person-vs-estate-illinois',
    title: 'Guardian of the Person vs. Guardian of the Estate in Illinois',
    url: '/blog/guardian-of-the-person-vs-estate-illinois/',
    date: 'Jul 13, 2026',
    summary:
      'Illinois splits guardianship into two roles: a guardian of the person handles care, residence, and medical decisions, while a guardian of the estate manages money and property and must account to the court. This guide explains each role\'s authority and duties, when you need both, limited vs. plenary guardianship, the estate accounting burden under 755 ILCS 5/24-11, and guardianship of a minor\'s estate.',
    excerpt:
      'Learn the difference between a guardian of the person and a guardian of the estate in Illinois — the authority, the duties, the bond and accounting, and when you need both.',
  },
  {
    slug: 'what-happens-when-guardianship-is-contested-illinois',
    title: 'What Happens When a Guardianship Is Contested in Illinois?',
    url: '/blog/what-happens-when-guardianship-is-contested-illinois/',
    date: 'Jul 12, 2026',
    summary:
      'What to expect when an Illinois guardianship is contested — the three ways a matter becomes contested (the respondent objects, a competing petition, or a move to remove a guardian), how the litigation unfolds with a guardian ad litem and an evidentiary hearing, the clear-and-convincing standard of proof, how a guardian is removed or replaced, how staged flat fees work, and how advance planning reduces the risk.',
    excerpt:
      'When a family disagrees or the proposed ward objects, an Illinois guardianship becomes litigation. Learn how a contested guardianship unfolds, how it is decided, and what it costs.',
  },
  {
    slug: 'how-to-fund-a-revocable-living-trust-illinois',
    title: 'How to Fund a Revocable Living Trust in Illinois: Step-by-Step Guide',
    url: '/blog/how-to-fund-a-revocable-living-trust-illinois/',
    date: 'Jul 8, 2026',
    summary:
      'Comprehensive guide to funding a revocable living trust in Illinois — why an unfunded trust provides zero protection, how to transfer real estate via deed, how to retitle bank and brokerage accounts, what assets to keep out of the trust, and how to coordinate beneficiary designations and a pour-over will for a complete estate plan.',
    excerpt:
      'Learn how to fund a revocable living trust in Illinois — which assets to transfer, how to retitle real estate and bank accounts, and what NOT to put in the trust.',
  },
  {
    slug: 'illinois-inheritance-laws-dying-without-a-will',
    title: 'Illinois Inheritance Laws: Who Inherits When You Die Without a Will',
    url: '/blog/illinois-inheritance-laws-dying-without-a-will/',
    date: 'Jul 1, 2026',
    summary: 'Comprehensive guide to Illinois intestate succession laws (755 ILCS 5/2-1) — who inherits your estate when you die without a will, how assets are divided among spouses, children, parents, and siblings, special situations for blended families and unmarried partners, and why a will almost always produces a better outcome.',
    excerpt: 'Learn who inherits in Illinois when someone dies without a will, how intestate succession divides assets between spouses, children, and other heirs — and why a will gives you far more control.',
  },
  {
    slug: 'trustee-vs-executor-illinois',
    title: 'Trustee vs. Executor in Illinois: Roles, Duties, and Which You Need',
    url: '/blog/trustee-vs-executor-illinois/',
    date: 'Jun 24, 2026',
    summary: 'Clear guide to the difference between a trustee and an executor in Illinois — how each is appointed, what duties each role carries, how the Illinois Trust Code and Probate Act govern each, and how to choose the right person (or people) for each role in your estate plan.',
    excerpt: 'Learn the difference between a trustee and executor in Illinois, what each role requires, and how to choose the right person for your estate plan.',
  },
  {
    slug: 'what-happens-to-digital-assets-when-you-die-illinois',
    title: 'What Happens to Digital Assets When You Die in Illinois?',
    url: '/blog/what-happens-to-digital-assets-when-you-die-illinois/',
    date: 'Jun 3, 2026',
    summary: 'Comprehensive guide to digital assets at death in Illinois — covering the RUFADAA (755 ILCS 10), how to grant executor access, what happens to cryptocurrency, social media accounts, online financial accounts, and digital content, plus a six-step practical plan for protecting your digital estate.',
    excerpt: 'Learn what Illinois law says about digital assets at death, why cryptocurrency can be permanently lost without a plan, and the practical steps to protect your digital estate.',
  },
  {
    slug: 'how-long-does-probate-take-in-illinois',
    title: 'How Long Does Probate Take in Illinois? 2026 Timeline Guide',
    url: '/blog/how-long-does-probate-take-in-illinois/',
    date: 'May 27, 2026',
    summary: 'Phase-by-phase guide to how long Illinois probate takes — from opening the estate through final distribution. Covers Cook County timelines, the mandatory six-month creditor period, factors that extend the process, summary probate and small estate affidavit options, and strategies to avoid probate entirely.',
    excerpt: 'Illinois probate typically takes 9–18 months. Learn what drives the timeline, how each phase works in Cook County, and how to help your family avoid probate entirely.',
  },
  {
    slug: 'beneficiary-designations-override-your-will-illinois',
    title: 'Beneficiary Designations Override Your Will in Illinois: What You Need to Know',
    url: '/blog/beneficiary-designations-override-your-will-illinois/',
    date: 'May 20, 2026',
    summary: 'Comprehensive guide explaining why beneficiary designations on life insurance, IRAs, 401(k)s, and POD/TOD accounts override your will in Illinois, which assets are affected, the most common mistakes families make, and how to coordinate your entire estate plan so every asset goes to the right person.',
    excerpt: 'Learn why beneficiary designations override your will in Illinois, which accounts are affected, and how to coordinate your will and designation forms so your estate plan works as intended.',
  },
  {
    slug: 'how-to-contest-a-will-in-illinois',
    title: 'How to Contest a Will in Illinois: Grounds, Deadlines, and the Legal Process',
    url: '/blog/how-to-contest-a-will-in-illinois/',
    date: 'May 4, 2026',
    summary: 'Complete guide to contesting a will in Illinois — who has legal standing, the six recognized grounds (lack of testamentary capacity, undue influence, fraud, improper execution, prior revocation, insane delusion), the strict 6-month deadline under 755 ILCS 5/8-1, and the step-by-step court process.',
    excerpt: 'Learn who can contest a will in Illinois, the six valid legal grounds, the 6-month deadline you cannot miss, and what happens to the estate if the challenge succeeds or fails.',
  },
  {
    slug: 'illinois-home-sellers-attorney-review-process',
    title: 'What Illinois Home Sellers Need to Know About the Attorney Review Process',
    url: '/blog/illinois-home-sellers-attorney-review-process/',
    date: 'Jun 18, 2026',
    summary: 'Seller-focused guide to the Illinois attorney review period — what your attorney reviews, common seller protections to negotiate, how to respond to buyer modification requests, and Illinois disclosure requirements.',
    excerpt: 'What Illinois home sellers need to know about the attorney review period — protecting your interests, responding to buyer modifications, and disclosure requirements.',
  },
  {
    slug: 'guardianship-vs-power-of-attorney-illinois',
    title: 'Guardianship vs. Power of Attorney in Illinois: What Every Family Needs to Know',
    url: '/blog/guardianship-vs-power-of-attorney-illinois/',
    date: 'Jun 17, 2026',
    summary: 'Comprehensive guide to guardianship vs. power of attorney in Illinois — how each is created, key differences in cost and court involvement, when a POA prevents guardianship, when guardianship becomes necessary anyway, and how to plan ahead with a complete estate plan to protect your family.',
    excerpt: 'Learn the key differences between guardianship and power of attorney in Illinois, why a POA costs a fraction of guardianship, and how to protect your family before a crisis hits.',
  },
  {
    slug: 'illinois-real-estate-transfer-tax',
    title: 'Illinois Real Estate Transfer Tax: What Sellers (and Buyers) Pay at Closing',
    url: '/blog/illinois-real-estate-transfer-tax/',
    date: 'Jun 16, 2026',
    summary: 'Complete guide to Illinois real estate transfer taxes — state, Cook County, and City of Chicago rates, who pays what, exemptions, the PTAX-203 form, and an interactive calculator by county.',
    excerpt: 'Understand every layer of Illinois real estate transfer tax — state, county, and city — with an interactive calculator and full breakdown of who pays what at closing.',
  },
  {
    slug: 'how-to-sell-a-house-during-probate-in-illinois',
    title: 'How to Sell a House During Probate in Illinois',
    url: '/blog/how-to-sell-a-house-during-probate-in-illinois/',
    date: 'Jun 11, 2026',
    summary: 'Complete guide to selling a house during Illinois probate — executor authority, independent vs. supervised administration, court approval process, timeline, tax implications, and tips for buyers purchasing probate property.',
    excerpt: 'Learn how to sell a house during Illinois probate, including executor authority, the court approval process, and how to close efficiently while protecting the estate.',
  },
  {
    slug: 'special-needs-trust-illinois-guide',
    title: 'Special Needs Trusts in Illinois: A Complete Guide for Families',
    url: '/blog/special-needs-trust-illinois-guide/',
    date: 'Jun 10, 2026',
    summary:
      'Complete guide to special needs trusts in Illinois — why direct inheritance destroys SSI and Medicaid eligibility, the difference between third-party and first-party (d4A) SNTs, what an SNT can pay for, how to create and fund one, trustee selection, and Illinois pooled trust alternatives.',
    excerpt:
      'Learn how a special needs trust preserves SSI and Medicaid for a disabled loved one in Illinois, the key differences between trust types, and how to set one up.',
  },
  {
    slug: 'how-to-hold-title-to-your-home-in-illinois',
    title: 'How to Hold Title to Your Home in Illinois: Joint Tenancy, Trust, or Sole Ownership?',
    url: '/blog/how-to-hold-title-to-your-home-in-illinois/',
    date: 'Jun 9, 2026',
    summary: 'Comprehensive guide to the four ways to hold title to real estate in Illinois — sole ownership, joint tenancy, tenancy in common, and revocable living trust — with probate, tax, and estate planning implications for each.',
    excerpt: 'Compare all four ways to hold title to your Illinois home and understand the probate, tax, and estate planning consequences of each choice.',
  },
  {
    slug: 'should-you-put-your-house-in-a-trust-in-illinois',
    title: 'Should You Put Your House in a Trust in Illinois?',
    url: '/blog/should-you-put-your-house-in-a-trust-in-illinois/',
    date: 'Jun 4, 2026',
    summary: 'Practical guide to transferring your Illinois home into a revocable living trust — benefits, how to do it, impact on homestead exemption, mortgage due-on-sale clause, property taxes, and when a trust is not necessary.',
    excerpt: 'Discover the benefits of putting your Illinois home in a trust, how it affects your mortgage and taxes, and when simpler alternatives like a TODI may work just as well.',
  },
  {
    slug: 'what-is-a-title-search-in-illinois',
    title: 'What Is a Title Search in Illinois and What Does It Find?',
    url: '/blog/what-is-a-title-search-in-illinois/',
    date: 'Jun 2, 2026',
    summary: 'Complete guide to title searches in Illinois — what is searched, what defects are found, how to read a title commitment, what clouds on title are, and how they are resolved before closing.',
    excerpt: 'Learn what a title search covers in Illinois, what common defects it uncovers, and how to read the title commitment your attorney reviews before closing.',
  },
  {
    slug: 'what-is-title-insurance-in-illinois',
    title: 'What Is Title Insurance in Illinois and Do You Actually Need It?',
    url: '/blog/what-is-title-insurance-in-illinois/',
    date: 'May 28, 2026',
    summary: "Complete guide to title insurance in Illinois — owner's vs. lender's policies, what is covered, what is excluded, cost, and why the owner's policy is optional but strongly recommended for every buyer.",
    excerpt: "Understand the difference between owner's and lender's title insurance in Illinois, what each covers, what they cost, and whether you really need both.",
  },
  {
    slug: 'warranty-deed-vs-quitclaim-deed-illinois',
    title: "Warranty Deed vs. Quitclaim Deed in Illinois: What's the Difference?",
    url: '/blog/warranty-deed-vs-quitclaim-deed-illinois/',
    date: 'May 26, 2026',
    summary: 'Clear comparison of all Illinois deed types — general warranty deed, special warranty deed, quitclaim deed, trustee\'s deed, and executor\'s deed — with guidance on which to use in which situation.',
    excerpt: 'Compare warranty deeds and quitclaim deeds in Illinois and learn which deed type is appropriate for arm\'s-length sales, family transfers, trusts, and estate transactions.',
  },
  {
    slug: 'how-to-add-or-remove-someone-from-a-property-deed-in-illinois',
    title: 'How to Add or Remove Someone from a Property Deed in Illinois',
    url: '/blog/how-to-add-or-remove-someone-from-a-property-deed-in-illinois/',
    date: 'May 21, 2026',
    summary: 'Step-by-step guide to adding or removing someone from an Illinois property deed — common scenarios (spouse, divorce, child, deceased co-owner), deed types, mortgage implications, tax considerations, and the recording process.',
    excerpt: 'Learn how to add or remove someone from an Illinois property deed, which deed type to use, and the mortgage and tax implications for each common scenario.',
  },
  {
    slug: 'what-is-a-quitclaim-deed-in-illinois',
    title: 'What Is a Quitclaim Deed in Illinois and When Should You Use One?',
    url: '/blog/what-is-a-quitclaim-deed-in-illinois/',
    date: 'May 19, 2026',
    summary: 'Complete guide to quitclaim deeds in Illinois — what they are, when to use them (family transfers, divorce, adding to trust, clearing title), when not to use them, legal requirements, and transfer tax implications.',
    excerpt: 'Understand what a quitclaim deed is in Illinois, when it is the right tool for your situation, and what the legal requirements and tax implications are.',
  },
  {
    slug: 'hidden-costs-of-buying-a-home-in-illinois',
    title: 'Hidden Costs of Buying a Home in Illinois: What to Budget Beyond the Purchase Price',
    url: '/blog/hidden-costs-of-buying-a-home-in-illinois/',
    date: 'May 14, 2026',
    summary: 'Complete breakdown of closing costs and hidden expenses for Illinois home buyers — attorney fees, title insurance, transfer taxes, recording fees, appraisal, inspection, prepaid taxes, and an interactive closing cost calculator.',
    excerpt: 'Budget accurately for your Illinois home purchase with this complete breakdown of every closing cost and hidden expense buyers face — including an interactive cost calculator.',
  },
  {
    slug: 'attorney-review-period-illinois-real-estate',
    title: 'What Is the Attorney Review Period in Illinois Real Estate?',
    url: '/blog/attorney-review-period-illinois-real-estate/',
    date: 'May 12, 2026',
    summary: 'Complete guide to the Illinois real estate attorney review period — the 5-business-day window after contract signing, what can be modified, how attorneys use it strategically, and what happens when it expires.',
    excerpt: 'Understand the Illinois attorney review period — what your attorney can modify, what happens if the buyer or seller objects, and how to use the 5-day window to protect your interests.',
  },
  {
    slug: 'what-to-expect-at-a-real-estate-closing-in-illinois',
    title: 'What to Expect at a Real Estate Closing in Illinois',
    url: '/blog/what-to-expect-at-a-real-estate-closing-in-illinois/',
    date: 'May 7, 2026',
    summary: 'Step-by-step guide to Illinois real estate closings — who attends, what documents you sign, what to bring, when you get the keys, and what your attorney does throughout the process.',
    excerpt: 'Everything buyers and sellers need to know about the Illinois real estate closing process — from document signing to key transfer.',
  },
  {
    slug: 'do-you-need-a-real-estate-attorney-in-illinois',
    title: 'Do You Need a Real Estate Attorney to Buy or Sell a Home in Illinois?',
    url: '/blog/do-you-need-a-real-estate-attorney-in-illinois/',
    date: 'May 5, 2026',
    summary: 'Illinois is an attorney state for real estate closings. Learn what a real estate attorney does at closing, how they differ from your agent, what they cost, and when their role is most critical.',
    excerpt: 'Illinois is an attorney state. Learn what a real estate attorney does at closing, what they cost, and why skipping representation is a risk most buyers and sellers should not take.',
  },
  {
    slug: 'what-makes-a-will-valid-in-illinois',
    title: 'What Makes a Will Valid in Illinois? Witnesses, Notarization, and Common Mistakes',
    url: '/blog/what-makes-a-will-valid-in-illinois/',
    date: 'Apr 30, 2026',
    summary: 'Complete guide to Illinois will requirements. Learn what makes a will legally valid in Illinois — including the five statutory requirements, witness rules, notarization, self-proved wills, holographic wills, and the eight most common execution mistakes that void a will.',
    excerpt: 'Understand the five legal requirements for a valid Illinois will, why notarization is optional, why holographic wills are not recognized, and the eight common mistakes that can void your will entirely.',
  },
  {
    slug: 'revocable-vs-irrevocable-trust-which-is-right-for-you-in-illinois',
    title: 'Revocable vs. Irrevocable Trust: Which Is Right for You in Illinois?',
    url: '/blog/revocable-vs-irrevocable-trust-which-is-right-for-you-in-illinois/',
    date: 'Apr 15, 2026',
    summary: 'Comprehensive guide comparing revocable and irrevocable trusts in Illinois. Covers the key differences in control, taxes, asset protection, cost, and flexibility, with Illinois-specific tax thresholds, real-world scenarios, and an interactive quiz to help you decide.',
    excerpt: 'Understand the key differences between revocable and irrevocable trusts in Illinois and discover which type fits your estate planning goals with our interactive comparison tool.',
  },
  {
    slug: 'how-to-open-an-estate-bank-account-for-probate-in-illinois',
    title: 'How to Open an Estate Bank Account for Probate in Illinois',
    url: '/blog/how-to-open-an-estate-bank-account-for-probate-in-illinois/',
    date: 'Apr 1, 2026',
    summary: 'Complete guide to opening and managing an estate bank account during Illinois probate. Covers required documents, step-by-step process, common mistakes, fiduciary responsibilities, and how to close the account once the estate is settled.',
    excerpt: 'Learn how to open an estate bank account in Illinois, what documents you need, common mistakes to avoid, and how to manage estate finances during probate.',
  },
  {
    slug: 'what-is-a-surety-bond-in-illinois-probate',
    title: "What Is a Surety Bond in Illinois Probate? When It's Required & What It Costs",
    url: '/blog/what-is-a-surety-bond-in-illinois-probate/',
    date: 'Mar 27, 2026',
    summary: "Complete guide to surety bonds in Illinois probate. Learn what a surety bond is, when Illinois courts require one, how much it costs, and how executors can avoid the requirement. Includes interactive bond cost calculator and real-world scenarios.",
    excerpt: "Understand surety bonds in Illinois probate: when they're required, what they cost, and how a bond waiver clause in your will can save your estate thousands.",
  },
  {
    slug: 'how-much-does-probate-cost-in-illinois',
    title: 'How Much Does Probate Cost in Illinois? (Cook County, DuPage & Kane)',
    url: '/blog/how-much-does-probate-cost-in-illinois/',
    date: 'Mar 27, 2026',
    summary: 'Detailed breakdown of probate costs in Illinois for Cook County, DuPage County, and Kane County. Covers court filing fees, attorney fees (hourly vs. flat fee), executor compensation, hidden costs, and includes an interactive cost calculator to estimate your total.',
    excerpt: 'Discover what probate really costs in Illinois with our county-by-county breakdown, interactive calculator, and comparison of hourly vs. flat-fee attorney billing.',
  },
  {
    slug: 'illinois-estate-planning-laws-changing-2026-cook-county-families',
    title: 'Illinois Estate Planning Laws Changing in 2026: What Cook County Families Need to Know',
    url: '/blog/illinois-estate-planning-laws-changing-2026-cook-county-families/',
    date: 'Mar 26, 2026',
    summary: 'A comprehensive guide to the Illinois estate planning law changes taking effect in 2026. Covers updates to the estate tax exemption, probate thresholds, power of attorney statutes, and what Cook County families should do now to protect their estates.',
    excerpt: 'Major changes to Illinois estate planning laws are taking effect in 2026. Discover what Cook County families need to know about estate tax updates, new probate thresholds, and how to protect your estate.',
  },
  {
    slug: 'what-happens-to-a-joint-bank-account-when-one-owner-dies',
    title: 'What Happens to a Joint Bank Account When One Owner Dies?',
    url: '/blog/what-happens-to-a-joint-bank-account-when-one-owner-dies/',
    date: 'Mar 20, 2026',
    summary: 'Comprehensive guide explaining what happens to joint bank accounts in Illinois after one owner dies. Covers right of survivorship, account types, probate avoidance, tax implications, potential pitfalls, and estate planning alternatives.',
    excerpt: 'Discover what happens to joint bank accounts when one owner passes away in Illinois. Learn about right of survivorship, probate avoidance, tax implications, and important considerations for your estate planning.',
  },
  {
    slug: 'what-is-summary-probate-in-cook-county-illinois',
    title: 'What Is Summary Probate in Cook County, Illinois — and When Can You Use It?',
    url: '/blog/what-is-summary-probate-in-cook-county-illinois/',
    date: 'Mar 19, 2026',
    summary: 'Comprehensive guide to summary administration in Cook County. Learn the $150,000 threshold, required conditions, limitations, and how this streamlined probate process compares to formal probate and small estate affidavits.',
    excerpt: "Discover when summary probate (summary administration) is available in Cook County, Illinois, and whether it's the right choice for your estate.",
  },
  {
    slug: 'when-is-probate-required-in-illinois',
    title: 'When Is Probate Required in Illinois? Complete 2026 Guide with Interactive Tools',
    url: '/blog/when-is-probate-required-in-illinois/',
    date: 'Feb 9, 2026',
    summary: 'Comprehensive guide explaining when probate is required in Illinois, when it can be avoided, and what alternatives exist. Includes an estate-value calculator, decision trees, and the current $150,000 small-estate-affidavit limit.',
    excerpt: 'Understand when Illinois law requires probate and discover alternatives with our interactive estate calculator and comprehensive guide.',
  },
  {
    slug: 'can-a-house-transfer-automatically-at-death-in-illinois-5-ways-it-can-and-3-ways-it-cant',
    title: "Can a House Transfer Automatically at Death in Illinois? 5 Ways It Can (and 3 Ways It Can't)",
    url: '/blog/can-a-house-transfer-automatically-at-death-in-illinois-5-ways-it-can-and-3-ways-it-cant/',
    date: 'Jan 27, 2026',
    summary: 'Comprehensive guide to automatic property transfer methods in Illinois. Learn which strategies avoid probate—joint tenancy, TODIs, living trusts, life estates—and which common approaches fail.',
    excerpt: 'Discover the five legal methods for automatic house transfer in Illinois and avoid the three costly mistakes that force probate.',
  },
  {
    slug: 'how-to-complete-a-small-estate-affidavit-in-illinois',
    title: 'How to Complete a Small Estate Affidavit in Illinois: Complete 2026 Guide',
    url: '/blog/how-to-complete-a-small-estate-affidavit-in-illinois/',
    date: 'Jan 27, 2026',
    summary: 'Learn how to complete an Illinois small estate affidavit for qualifying personal estates of $150,000 or less. This guide covers eligibility, required documents, steps, and common mistakes.',
    excerpt: 'Complete guide to filing a small estate affidavit in Illinois, including eligibility, forms, and step-by-step instructions.',
  },
  {
    slug: 'understanding-the-basics-of-estate-planning',
    title: 'Understanding the Basics of Estate Planning',
    url: '/blog/understanding-the-basics-of-estate-planning/',
    date: 'Nov 5, 2025',
    summary: 'Estate planning is essential for protecting your assets and ensuring your wishes are honored. This guide covers the fundamental documents and strategies every Illinois residents should consider.',
    excerpt: 'Learn the essential components of estate planning and how to protect your assets and loved ones in Illinois.',
  },
  {
    slug: 'what-is-a-simple-estate-plan-in-chicago-illinois',
    title: 'What Is a Simple Estate Plan in Chicago, Illinois?',
    url: '/blog/what-is-a-simple-estate-plan-in-chicago-illinois/',
    date: 'Nov 19, 2025',
    summary: 'A simple estate plan in Chicago defines how to manage assets, health care, and legal affairs. This comprehensive guide explains the essential documents and local considerations Illinois residents need to protect their families and avoid probate.',
    excerpt: 'Discover what makes up a simple estate plan in Chicago and why additional tools may be necessary for homeowners.',
  },
  {
    slug: 'the-financial-impact-of-dying-without-a-will-in-illinois-and-the-value-of-estate-planning',
    title: 'The Financial Impact of Dying Without a Will in Illinois',
    url: '/blog/the-financial-impact-of-dying-without-a-will-in-illinois-and-the-value-of-estate-planning/',
    date: 'Nov 12, 2025',
    summary: 'Dying without a will in Illinois triggers intestate succession laws, leading to costly probate, family disputes, and unintended asset distribution. This guide explores the financial consequences and how proper estate planning protects your family.',
    excerpt: 'Understand the costs and complications of dying without a will in Illinois and how to avoid them.',
  },
  {
    slug: 'understanding-the-responsibilities-of-an-estate-executor-in-illinois',
    title: 'Understanding the Responsibilities of an Estate Executor in Illinois',
    url: '/blog/understanding-the-responsibilities-of-an-estate-executor-in-illinois/',
    date: 'Nov 8, 2025',
    summary: 'Serving as an estate executor in Illinois involves significant legal and financial responsibilities. This guide outlines the key duties, timeline, and potential challenges executors face.',
    excerpt: 'Learn what it takes to serve as an executor and fulfill your fiduciary duties in Illinois probate.',
  },
  {
    slug: 'so-you-ve-been-named-executor-a-comprehensive-guide-to-administering-an-illinois-estate',
    title: "So You've Been Named Executor: A Comprehensive Guide",
    url: '/blog/so-you-ve-been-named-executor-a-comprehensive-guide-to-administering-an-illinois-estate/',
    date: 'Oct 29, 2025',
    summary: 'Being named executor is both an honor and a responsibility. This comprehensive guide walks you through every step of Illinois probate administration, from filing the will to final distribution.',
    excerpt: 'A step-by-step guide to fulfilling your role as executor and navigating Illinois probate successfully.',
  },
  {
    slug: 'advantages-and-disadvantages-of-revocable-living-trusts-in-illinois',
    title: 'Advantages and Disadvantages of Revocable Living Trusts in Illinois',
    url: '/blog/advantages-and-disadvantages-of-revocable-living-trusts-in-illinois/',
    date: 'Oct 22, 2025',
    summary: 'Revocable living trusts offer probate avoidance and privacy but come with upfront costs and ongoing management. This guide weighs the pros and cons for Illinois residents.',
    excerpt: 'Explore whether a revocable living trust is the right choice for your Illinois estate plan.',
  },
  {
    slug: 'selecting-a-trustee-for-your-illinois-revocable-trust',
    title: 'Selecting a Trustee for Your Illinois Revocable Trust',
    url: '/blog/selecting-a-trustee-for-your-illinois-revocable-trust/',
    date: 'Oct 15, 2025',
    summary: "Choosing the right trustee is critical to your trust's success. This guide explains the trustee's role, essential qualities to look for, and common pitfalls to avoid.",
    excerpt: 'Learn how to choose a trustee who will manage your trust responsibly and honor your wishes.',
  },
  {
    slug: 'essential-clauses-for-your-illinois-revocable-living-trust',
    title: 'Essential Clauses for Your Illinois Revocable Living Trust',
    url: '/blog/essential-clauses-for-your-illinois-revocable-living-trust/',
    date: 'Oct 8, 2025',
    summary: 'A well-drafted revocable living trust includes specific clauses to ensure proper asset management and distribution. This guide covers the essential provisions every Illinois trust should contain.',
    excerpt: 'Discover the critical clauses that make your Illinois revocable living trust effective and enforceable.',
  },
  {
    slug: 'what-are-the-key-benefits-of-setting-up-a-trust-in-illinois',
    title: 'What Are the Key Benefits of Setting Up a Trust in Illinois?',
    url: '/blog/what-are-the-key-benefits-of-setting-up-a-trust-in-illinois/',
    date: 'Sep 30, 2025',
    summary: 'Trusts provide probate avoidance, privacy, control, and asset protection. This guide explains why Illinois residents choose trusts and how they compare to wills.',
    excerpt: 'Understand the powerful benefits trusts offer for Illinois estate planning.',
  },
  {
    slug: 'trust-funding-check-list',
    title: "Trust Funding Checklist: Don't Let Your Trust Fail",
    url: '/blog/trust-funding-check-list/',
    date: 'Sep 24, 2025',
    summary: 'A trust is only effective if properly funded. This checklist helps you transfer assets into your trust correctly to ensure it works when needed.',
    excerpt: 'Follow this comprehensive checklist to properly fund your trust and avoid common mistakes.',
  },
  {
    slug: 'understanding-legal-authority-in-illinois',
    title: 'Understanding Legal Authority in Illinois: Powers of Attorney and Guardianship',
    url: '/blog/understanding-legal-authority-in-illinois/',
    date: 'Sep 17, 2025',
    summary: 'Powers of attorney and guardianship serve different purposes in Illinois. This guide clarifies when each is needed and how they protect you during incapacity.',
    excerpt: 'Learn the difference between powers of attorney and guardianship and why advance planning matters.',
  },
  {
    slug: 'do-you-really-need-a-power-of-attorney-in-illinois',
    title: 'Do You Really Need a Power of Attorney in Illinois?',
    url: '/blog/do-you-really-need-a-power-of-attorney-in-illinois/',
    date: 'Sep 10, 2025',
    summary: 'Powers of attorney are essential for avoiding guardianship and ensuring someone can manage your affairs during incapacity. This guide explains why every adult needs these documents.',
    excerpt: 'Discover why powers of attorney are critical for protecting yourself and your family in Illinois.',
  },
  {
    slug: 'how-estate-taxes-work-in-illinois',
    title: 'How Estate Taxes Work in Illinois',
    url: '/blog/how-estate-taxes-work-in-illinois/',
    date: 'Sep 3, 2025',
    summary: 'Illinois has one of the lowest estate tax exemptions in the nation. This guide explains how the tax works, who it affects, and strategies to minimize your estate tax burden.',
    excerpt: 'Learn how Illinois estate tax impacts your estate and planning strategies to reduce it.',
  },
  {
    slug: 'how-transfer-on-death-instruments-work-in-illinois',
    title: 'How Transfer-on-Death Instruments Work in Illinois',
    url: '/blog/how-transfer-on-death-instruments-work-in-illinois/',
    date: 'Aug 27, 2025',
    summary: 'Transfer-on-Death Instruments (TODIs) allow Illinois homeowners to transfer real estate directly to beneficiaries without probate. This guide covers requirements, benefits, and limitations.',
    excerpt: 'Explore how TODIs can help you avoid probate on your Illinois real estate.',
  },
  {
    slug: 'estate-planning-for-blended-families-in-illinois-8-mistakes-that-break-hearts-and-budgets',
    title: 'Estate Planning for Blended Families: 8 Mistakes to Avoid',
    url: '/blog/estate-planning-for-blended-families-in-illinois-8-mistakes-that-break-hearts-and-budgets/',
    date: 'Aug 20, 2025',
    summary: 'Blended families face unique estate planning challenges. This guide identifies eight critical mistakes that can lead to family conflict and financial loss, plus solutions to protect everyone.',
    excerpt: 'Avoid costly mistakes in your blended family estate plan with these essential strategies.',
  },
  {
    slug: 'what-happens-to-your-estate-plan-when-you-get-divorced-and-why-you-should-update-it',
    title: 'What Happens to Your Estate Plan When You Get Divorced?',
    url: '/blog/what-happens-to-your-estate-plan-when-you-get-divorced-and-why-you-should-update-it/',
    date: 'Aug 13, 2025',
    summary: "Divorce significantly impacts your estate plan, but Illinois law doesn't automatically update everything. This guide explains what changes automatically and what requires your action.",
    excerpt: 'Understand how divorce affects your estate plan and why immediate updates are critical.',
  },
  {
    slug: '7-overlooked-steps-that-make-or-break-an-illinois-estate-plan',
    title: '7 Overlooked Steps That Make or Break an Illinois Estate Plan',
    url: '/blog/7-overlooked-steps-that-make-or-break-an-illinois-estate-plan/',
    date: 'Aug 6, 2025',
    summary: 'Many estate plans fail due to overlooked details. This guide reveals seven critical steps often missed that can make the difference between a smooth transition and family chaos.',
    excerpt: 'Discover the often-missed details that determine whether your estate plan succeeds or fails.',
  },
  {
    slug: 'legal-considerations-for-aging-adults',
    title: 'Legal Considerations for Aging Adults in Illinois',
    url: '/blog/legal-considerations-for-aging-adults/',
    date: 'Jul 30, 2025',
    summary: 'As we age, legal planning becomes increasingly important. This guide covers essential documents, healthcare decisions, and financial protections every aging adult should consider.',
    excerpt: 'Prepare for aging with the right legal protections and planning documents in Illinois.',
  },
  {
    slug: 'ways-to-protect-your-assets-for-the-future',
    title: 'Ways to Protect Your Assets for the Future',
    url: '/blog/ways-to-protect-your-assets-for-the-future/',
    date: 'Jul 23, 2025',
    summary: "Asset protection strategies help shield your wealth from creditors, lawsuits, and estate taxes. This guide explores legal methods to protect what you've worked hard to build.",
    excerpt: "Learn effective strategies to protect your assets and preserve wealth for future generations.",
  },
  {
    slug: 'what-happens-if-you-become-incapacitated-without-a-plan-in-illinois',
    title: 'What Happens If You Become Incapacitated Without a Plan in Illinois?',
    url: '/blog/what-happens-if-you-become-incapacitated-without-a-plan-in-illinois/',
    date: 'Jul 16, 2025',
    summary: 'Without powers of attorney, your family may need court-appointed guardianship to manage your affairs during incapacity. This guide explains the consequences and how to avoid them.',
    excerpt: 'Understand the costly and difficult guardianship process that occurs without advance planning.',
  },
  {
    slug: 'cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law',
    title: 'Cook County Probate Paperwork: Every Form, One Bookmark',
    url: '/blog/cook-county-probate-paperwork-every-form-one-bookmark-illinois-estate-law/',
    date: 'Jul 9, 2025',
    summary: "Navigating Cook County probate requires numerous forms and strict procedures. This comprehensive resource provides access to every form you'll need in one convenient location.",
    excerpt: 'Access all Cook County probate forms and requirements in one comprehensive guide.',
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getAdjacentPosts(slug: string): {
  previous: BlogPost | undefined;
  next: BlogPost | undefined;
} {
  const currentIndex = blogPosts.findIndex(post => post.slug === slug);

  return {
    previous: currentIndex > 0 ? blogPosts[currentIndex - 1] : undefined,
    next: currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : undefined,
  };
}

function inferTopicFromSlug(slug: string): string {
  if (/real-estate|deed|title-search|title-insurance|closing|quitclaim|warranty-deed|transfer-tax|home-seller|attorney-review-period|sell-a-house-during-probate|hold-title|put-your-house-in-a-trust/.test(slug)) return 'Real Estate';
  if (/trust|trustee/.test(slug)) return 'Trusts';
  if (/contest-a-will|will-contest/.test(slug)) return 'Probate';
  if (/probate|executor|estate-bank|small-estate|surety-bond/.test(slug)) return 'Probate';
  if (/power-of-attorney/.test(slug)) return 'Powers of Attorney';
  if (/guardian/.test(slug)) return 'Guardianship';
  if (/dying-without-a-will|financial-impact-of-dying/.test(slug)) return 'Estate Planning';
  if (/what-makes-a-will-valid|will-package|\bwills?\b/.test(slug)) return 'Wills';
  return 'Estate Planning';
}

export function getRelatedPosts(slug: string, count: number = 3): BlogPost[] {
  const currentTopic = inferTopicFromSlug(slug);

  // Same-topic posts first (excluding current), then fill with recent posts
  const sameTopic = blogPosts.filter(
    p => p.slug !== slug && inferTopicFromSlug(p.slug) === currentTopic
  );
  const otherPosts = blogPosts.filter(
    p => p.slug !== slug && inferTopicFromSlug(p.slug) !== currentTopic
  );

  const pool = [...sameTopic, ...otherPosts];
  return pool.slice(0, count);
}
