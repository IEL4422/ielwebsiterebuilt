'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle2,
  CircleAlert as AlertCircle,
  FileText,
  Gift,
  Shield,
  TrendingDown,
  BookOpen,
  DollarSign,
} from 'lucide-react';
import TableOfContents from '@/components/blog/TableOfContents';
import BlogNavigation from '@/components/blog/BlogNavigation';
import RelatedArticles from '@/components/blog/RelatedArticles';
import BlogContactForm from '@/components/blog/BlogContactForm';
import { getBlogPost, getAdjacentPosts, getRelatedPosts } from '@/lib/blog-posts-data';

const SLUG = 'gifting-strategies-reduce-estate-tax-illinois';

export default function Page() {
  const currentPost = getBlogPost(SLUG);
  const { previous, next } = getAdjacentPosts(SLUG);
  const relatedPosts = getRelatedPosts(SLUG, 3);

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const tocItems = [
    { id: 'article-summary', title: 'Article Summary', level: 2, numeration: '1' },
    {
      id: 'illinois-estate-tax-primer',
      title: 'The Illinois Estate Tax: Why Gifting Matters',
      level: 2,
      numeration: '2',
    },
    {
      id: 'annual-gift-exclusion',
      title: 'The Annual Gift Tax Exclusion',
      level: 2,
      numeration: '3',
      children: [
        { id: 'how-the-exclusion-works', title: 'How the Annual Exclusion Works', level: 3, numeration: '3.1' },
        { id: 'gift-splitting-spouses', title: 'Gift-Splitting for Married Couples', level: 3, numeration: '3.2' },
      ],
    },
    {
      id: 'direct-tuition-medical',
      title: 'Direct Payment of Tuition and Medical Expenses',
      level: 2,
      numeration: '4',
    },
    { id: '529-plans', title: '529 College Savings Plans and Superfunding', level: 2, numeration: '5' },
    {
      id: 'irrevocable-trusts',
      title: 'Irrevocable Trusts That Remove Assets From Your Estate',
      level: 2,
      numeration: '6',
      children: [
        { id: 'ilit', title: 'Irrevocable Life Insurance Trusts (ILITs)', level: 3, numeration: '6.1' },
        { id: 'slat', title: 'Spousal Lifetime Access Trusts (SLATs)', level: 3, numeration: '6.2' },
        { id: 'gift-trust', title: 'Irrevocable Gift Trusts for Descendants', level: 3, numeration: '6.3' },
      ],
    },
    { id: 'what-illinois-counts', title: 'What Illinois Counts as Part of Your Taxable Estate', level: 2, numeration: '7' },
    { id: 'faq', title: 'Frequently Asked Questions', level: 2, numeration: '8' },
    { id: 'next-steps', title: 'Next Steps', level: 2, numeration: '9' },
  ];

  const faqs = [
    {
      question: 'Does Illinois have its own gift tax?',
      answer:
        'No. Illinois does not impose a state-level gift tax. Only the federal gift tax applies to lifetime transfers, and most people never actually pay federal gift tax because of the very large federal lifetime exemption (over $13 million per person in 2026, though this amount is subject to change). The practical significance: gifts you make during your lifetime are not taxed in Illinois at the time of the gift, but they can still reduce your Illinois taxable estate if structured correctly — particularly gifts that remove assets and all future appreciation from your estate.',
    },
    {
      question: 'How much can I give each year without filing a federal gift tax return?',
      answer:
        'In 2026, the federal annual gift tax exclusion is $18,000 per recipient. If you give any single person more than $18,000 in a calendar year, you must file IRS Form 709 (the gift tax return), but you do not necessarily owe any tax — the excess simply reduces your lifetime federal exemption. Gifts at or below $18,000 per recipient per year require no filing. Married couples can combine their exclusions through gift-splitting, effectively giving up to $36,000 per recipient per year with no filing required (though a gift-splitting election on Form 709 is still recommended when one spouse does the giving).',
    },
    {
      question: 'Do annual gifts reduce my Illinois estate for estate tax purposes?',
      answer:
        'Yes — with an important caveat. Illinois does not impose a gift tax and does not "add back" gifts to your estate the way some states do. Gifts that you make during your lifetime and that are completed gifts under federal gift tax rules remove those assets — and all future appreciation on them — from your Illinois taxable estate. This is the central appeal of a systematic gifting program: you shift both the gifted asset and everything it grows into out of your estate permanently. The exception is certain transfers made within three years of death and certain retained-interest transfers, which may be pulled back into the federal gross estate under Internal Revenue Code rules.',
    },
    {
      question: 'What is "superfunding" a 529 plan and how does it help with estate planning?',
      answer:
        'Superfunding is a technique that allows a contributor to make five years of annual gift tax exclusions in a single contribution to a 529 college savings account. In 2026, with an $18,000 annual exclusion, a single contributor can contribute up to $90,000 to a 529 plan in one year and elect to treat it as made over five years, with no gift tax consequences (assuming no other gifts to that beneficiary during the five-year period). A married couple can jointly superfund up to $180,000 per child or grandchild in a single year. This is an especially powerful estate planning tool for grandparents who want to shift a meaningful amount of assets out of their estate quickly while maintaining indirect benefit (the funds stay in the account for the grandchild\'s education).',
    },
    {
      question: 'Can I still benefit from assets I put in an irrevocable trust?',
      answer:
        'It depends on the type of irrevocable trust and how it is structured. A Spousal Lifetime Access Trust (SLAT) allows your spouse to be a discretionary beneficiary, so your spouse can receive distributions from the trust if needed — though you personally cannot receive distributions. This provides indirect access while still removing assets from both spouses\' estates (with careful planning to avoid estate inclusion). Other irrevocable trusts, such as a standard irrevocable gift trust for children, do not allow you or your spouse to receive distributions. The tradeoff is clear: the more access you retain, the more likely the IRS is to include the assets in your estate.',
    },
    {
      question: 'What is the Illinois estate tax rate and when does it apply?',
      answer:
        'Illinois imposes a state estate tax on estates with a gross value over $4 million (as of 2026). The tax is computed on a graduated schedule beginning at approximately 0.8% and rising to a top marginal rate of 16% on the amount exceeding $10.04 million. The Illinois estate tax applies to Illinois residents\' worldwide assets and to nonresidents\' Illinois-sited property (primarily Illinois real estate and business interests). There is an unlimited marital deduction — meaning assets passing to a surviving spouse are not subject to Illinois estate tax at the first death — but those assets will be included in the surviving spouse\'s estate when they later die.',
    },
  ];

  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Gifting Strategies to Reduce Illinois Estate Tax',
    description:
      'Illinois residents with estates over $4 million face state estate tax. Learn how annual gift exclusions, 529 plans, and irrevocable trusts can reduce your exposure.',
    author: {
      '@type': 'Person',
      name: 'Mary Liberty',
      jobTitle: 'Estate Planning Attorney',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Illinois Estate Law',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.illinoisestatelaw.com/logo.png',
      },
    },
    datePublished: '2026-12-16',
    dateModified: '2026-12-16',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.illinoisestatelaw.com/blog/gifting-strategies-reduce-estate-tax-illinois/',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#33414E] via-[#4A708B] to-[#33414E] py-16 sm:py-20">
          <div className="mx-auto max-w-[1140px] px-5 xl:px-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
            >
              <span className="text-lg">&larr;</span>
              Back to Blog
            </Link>
            <div className="max-w-4xl">
              <div className="flex items-center gap-2 mb-6">
                <span className="px-4 py-1.5 bg-white/20 text-white rounded-full text-sm font-['Plus_Jakarta_Sans'] font-semibold">
                  Estate Planning
                </span>
                <span className="text-white/80 text-sm font-['Plus_Jakarta_Sans']">&bull;</span>
                <span className="text-white/80 text-sm font-['Plus_Jakarta_Sans'] flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  11 min read
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white font-['Plus_Jakarta_Sans'] leading-tight">
                Gifting Strategies to Reduce Your Illinois Estate Tax
              </h1>
              <p className="text-xl text-white/90 font-['Plus_Jakarta_Sans'] leading-relaxed mt-6">
                Illinois taxes estates worth more than $4 million — a threshold that catches many middle-class families, especially those who own a home and retirement accounts. Strategic gifting during your lifetime is one of the most effective tools to reduce that exposure. Here is exactly how it works.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-white/80 font-['Plus_Jakarta_Sans'] text-sm mt-6">
                <span>By Mary Liberty, Estate Planning Attorney</span>
                <span>&bull;</span>
                <time>December 16, 2026</time>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-[1240px] mx-auto px-5 py-12">
          <article className="prose prose-lg max-w-none">
            <TableOfContents items={tocItems} />

            {/* 1. Article Summary */}
            <h2 id="article-summary" className="text-2xl font-bold mt-8 mb-4 font-['Plus_Jakarta_Sans']">
              Article Summary
            </h2>

            <div className="bg-blue-50 border-l-4 border-[#547298] p-6 my-8 rounded-r-lg">
              <div className="flex items-start gap-3">
                <Gift className="w-6 h-6 text-[#4a708b] flex-shrink-0 mt-1" />
                <div>
                  <p className="mb-4 font-semibold text-lg font-['Plus_Jakarta_Sans']">
                    Illinois imposes a state estate tax starting at $4 million — well below the federal threshold. Lifetime gifting moves assets out of your estate permanently, reducing or eliminating the tax your family would otherwise owe.
                  </p>
                  <p className="mb-4 font-['Plus_Jakarta_Sans']">
                    The core tools are the federal annual gift tax exclusion ($18,000 per recipient in 2026), direct payment of tuition and medical expenses (unlimited and completely separate from the annual exclusion), 529 college savings plan superfunding, and irrevocable trusts that legally remove assets — and all future growth on those assets — from your taxable estate.
                  </p>
                  <p className="mb-0 font-['Plus_Jakarta_Sans']">
                    This guide explains each strategy in plain language, what Illinois specifically allows, and how to integrate gifting into a comprehensive estate plan.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick reference */}
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 my-8">
              <h3 className="font-bold text-[#33414E] text-lg mb-4 font-['Plus_Jakarta_Sans']">
                Key Numbers at a Glance (2026)
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: 'Illinois estate tax exemption per person', type: '$4 Million', color: 'blue' },
                  { label: 'Federal annual gift exclusion per recipient', type: '$18,000', color: 'amber' },
                  { label: 'Top Illinois estate tax marginal rate', type: '16%', color: 'green' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`rounded-lg p-4 border text-center ${
                      item.color === 'blue'
                        ? 'bg-blue-50 border-blue-200'
                        : item.color === 'amber'
                        ? 'bg-amber-50 border-amber-200'
                        : 'bg-green-50 border-green-200'
                    }`}
                  >
                    <p
                      className={`text-xl font-bold mb-1 font-['Plus_Jakarta_Sans'] ${
                        item.color === 'blue'
                          ? 'text-blue-700'
                          : item.color === 'amber'
                          ? 'text-amber-700'
                          : 'text-green-700'
                      }`}
                    >
                      {item.type}
                    </p>
                    <p className="text-sm text-gray-600 font-['Plus_Jakarta_Sans']">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Illinois Estate Tax Primer */}
            <h2 id="illinois-estate-tax-primer" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              The Illinois Estate Tax: Why Gifting Matters
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Illinois is one of only a handful of states that imposes a separate state estate tax — and its exemption threshold of <strong>$4 million per person</strong> is significantly lower than the federal exemption (over $13 million per person in 2026). That gap catches many families who would owe nothing at the federal level but still face a substantial Illinois tax bill.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Consider a couple in their late 60s who own a Chicago home worth $900,000, have $1.5 million in retirement accounts, $800,000 in brokerage accounts, and $1 million in life insurance. Their combined estate approaches $4.2 million — already over the threshold for one spouse and potentially creating significant Illinois estate tax exposure when the surviving spouse eventually dies.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              The Illinois estate tax rate starts low but climbs steeply. On the first amount over the $4 million exemption, the rate is relatively modest — but it reaches 16% on the highest bracket. For an estate of $6 million, the Illinois estate tax can exceed $400,000. For estates of $8–10 million, the tax often exceeds $700,000–$1 million.
            </p>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-5 my-8 rounded-r-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-800 mb-1 font-['Plus_Jakarta_Sans']">The Illinois estate tax applies to the surviving spouse&apos;s estate</p>
                  <p className="text-amber-700 text-sm font-['Plus_Jakarta_Sans'] leading-relaxed">
                    Assets passing to a surviving spouse are exempt from Illinois estate tax at the first death (the unlimited marital deduction). But those assets are fully included in the surviving spouse&apos;s estate at their later death. This &ldquo;doubling up&rdquo; is why married couples often need to plan for both spouses&apos; estates — not just the first to die. See our guide on{' '}
                    <Link href="/blog/illinois-estate-tax-cliff-explained/" className="text-amber-700 underline font-['Plus_Jakarta_Sans']">
                      the Illinois estate tax cliff
                    </Link>{' '}
                    for a deeper explanation of this phenomenon.
                  </p>
                </div>
              </div>
            </div>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              The good news: Illinois does not impose a state-level <strong>gift tax</strong>. Gifts you make during your lifetime are not taxed in Illinois at the time of transfer. This creates a significant planning opportunity: by systematically moving assets out of your estate through lifetime gifts, you can reduce — and in some cases eliminate — the Illinois estate tax your family would otherwise owe.
            </p>

            {/* 3. Annual Gift Tax Exclusion */}
            <h2 id="annual-gift-exclusion" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              The Annual Gift Tax Exclusion
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              The federal annual gift tax exclusion is the single most widely used gifting tool in estate planning. It allows you to give a specified amount to any number of recipients each calendar year without any federal gift tax consequences — no filing required, no reduction in your lifetime exemption, and no Illinois estate tax on the transferred amount.
            </p>

            <h3 id="how-the-exclusion-works" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              How the Annual Exclusion Works
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              In 2026, the annual exclusion is <strong>$18,000 per recipient</strong>. This amount is indexed for inflation in $1,000 increments, so it may increase in future years. The exclusion applies per recipient — not per donor — meaning you can give $18,000 to as many different people as you like in the same year with no filing requirement and no gift tax consequences.
            </p>

            <div className="space-y-3 my-6">
              {[
                {
                  label: 'Unlimited number of recipients',
                  detail:
                    'You can give $18,000 each to your three children, five grandchildren, two siblings, and ten friends — $160,000 total — in a single year with no gift tax or filing obligation. The exclusion is per recipient, not an aggregate cap.',
                },
                {
                  label: 'Assets leave your estate permanently',
                  detail:
                    'Once a gift is complete — meaning the recipient has full ownership and control — the asset and all future appreciation on it are permanently outside your estate. A gift of $18,000 worth of stock today that grows to $50,000 by the time you die means $50,000 that never enters your Illinois taxable estate.',
                },
                {
                  label: 'The exclusion resets every January 1',
                  detail:
                    'You cannot carry unused exclusion forward to future years, and there is no lookback that counts prior years\' gifts against the current year. Each year starts fresh. This encourages a systematic, annual gifting program rather than waiting.',
                },
                {
                  label: 'Cash, securities, and other assets all qualify',
                  detail:
                    'The annual exclusion applies to any type of asset — cash, publicly traded stocks, mutual funds, real estate interests, and more. The key requirement is that the gift be of a present interest, meaning the recipient has immediate access and use of the asset.',
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-gray-700 font-['Plus_Jakarta_Sans']">
                  <CheckCircle2 className="w-5 h-5 text-[#4a708b] mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-gray-900">{item.label}:</strong> {item.detail}
                  </div>
                </div>
              ))}
            </div>

            <h3 id="gift-splitting-spouses" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Gift-Splitting for Married Couples
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Married couples can double the annual exclusion by electing <strong>gift-splitting</strong> on IRS Form 709. When both spouses consent, a gift made by one spouse is treated as made half by each spouse — effectively allowing up to $36,000 per recipient per year with no gift tax consequences, even if only one spouse has the assets.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              For a couple with three adult children and six grandchildren, gift-splitting allows up to $324,000 in tax-free gifts every single year — removing those assets from both spouses&apos; combined estate over time. Over a decade, this systematic approach can remove more than $3 million from a taxable estate before any other strategy is employed.
            </p>

            {/* 4. Direct Payment */}
            <h2 id="direct-tuition-medical" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Direct Payment of Tuition and Medical Expenses
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              One of the most powerful — and least used — estate planning tools is the <strong>medical and educational exclusion</strong> under IRC § 2503(e). Payments made directly to an educational institution for tuition, or directly to a healthcare provider for medical expenses, are completely excluded from gift tax. These payments do not count against your annual exclusion, do not reduce your federal lifetime exemption, and do not appear on a gift tax return.
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 my-8">
              <h3 className="font-bold text-[#33414E] text-base mb-4 font-['Plus_Jakarta_Sans']">
                Critical Rules for the Direct-Payment Exclusion
              </h3>
              <div className="space-y-4">
                {[
                  {
                    rule: 'Payment must go directly to the institution',
                    detail:
                      'The check must be written directly to the school or healthcare provider — not to the student or patient. If you give your grandchild money to pay their tuition themselves, it counts as a regular gift subject to the annual exclusion limit. Only direct payment to the institution qualifies.',
                  },
                  {
                    rule: 'Tuition only — not room, board, or fees',
                    detail:
                      'The educational exclusion applies only to tuition. Room, board, books, activity fees, and other educational expenses are not covered. These can be paid using the annual gift exclusion, but they do not fall under the unlimited direct-payment exclusion.',
                  },
                  {
                    rule: 'Medical expenses must qualify under federal tax law',
                    detail:
                      'The medical exclusion applies to expenses that would qualify as deductible medical expenses under IRC § 213 — meaning diagnosis, treatment, and prevention of disease, as well as health insurance premiums paid directly to the insurer. Cosmetic procedures not related to disease or injury generally do not qualify.',
                  },
                  {
                    rule: 'No dollar limit and no filing requirement',
                    detail:
                      'There is no cap on the amount you can pay directly to educational institutions or medical providers under this exclusion. You could pay $80,000 of a grandchild\'s annual private university tuition with no gift tax and no filing required — and still use the full $18,000 annual exclusion to give that grandchild additional cash.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-gray-700 font-['Plus_Jakarta_Sans']">
                    <CheckCircle2 className="w-5 h-5 text-[#4a708b] mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-gray-900">{item.rule}:</strong> {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Grandparents with large estates who also have grandchildren attending college — or family members with significant medical expenses — should actively use this exclusion. The combination of direct tuition payments plus annual gift exclusions can remove $50,000–$100,000 or more per grandchild per year from an estate, completely free of gift tax.
            </p>

            {/* 5. 529 Plans */}
            <h2 id="529-plans" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              529 College Savings Plans and Superfunding
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Illinois&apos;s Bright Start and Bright Directions 529 college savings plans offer an additional estate planning benefit beyond their tax-deferred growth and income-tax deduction. Contributions to a 529 plan are treated as completed gifts to the named beneficiary, removing the contributed amount from your estate — while you retain the ability to change beneficiaries or reclaim the funds (subject to a 10% penalty and income tax on earnings if not used for education).
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              More importantly, federal law allows a technique called <strong>superfunding</strong>: contributing up to five years of annual exclusion gifts in a single year. In 2026, a single contributor can deposit up to $90,000 into a 529 plan for one beneficiary and elect to treat it as made over five years on IRS Form 709. A married couple can superfund up to $180,000 per beneficiary in a single year.
            </p>

            <div className="grid md:grid-cols-2 gap-4 my-6">
              <div className="bg-[#33414E] text-white rounded-xl p-5">
                <DollarSign className="w-6 h-6 mb-3 opacity-80" />
                <h4 className="font-bold text-base mb-3 font-['Plus_Jakarta_Sans']">Why 529 Superfunding Works for Estate Planning</h4>
                <ul className="space-y-2 text-sm text-white/85 font-['Plus_Jakarta_Sans']">
                  {[
                    'Removes up to $180,000 per grandchild in one year (married couple)',
                    'Funds grow income-tax free when used for education',
                    'You retain control — can change beneficiaries or reclaim funds',
                    'Illinois offers a state income tax deduction on contributions',
                    'Unused funds can be rolled to a Roth IRA (up to $35,000 lifetime, subject to rules)',
                    'No estate tax on future growth — it all stays outside your estate',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#4A708B] text-white rounded-xl p-5">
                <AlertCircle className="w-6 h-6 mb-3 opacity-80" />
                <h4 className="font-bold text-base mb-3 font-['Plus_Jakarta_Sans']">Superfunding Rules to Know</h4>
                <ul className="space-y-2 text-sm text-white/85 font-['Plus_Jakarta_Sans']">
                  {[
                    'No additional gifts to same beneficiary for five years after superfunding',
                    'Must file IRS Form 709 and make the five-year election',
                    'If you die during the five-year period, a prorated portion returns to your estate',
                    'Applies per beneficiary — superfund multiple grandchildren in the same year',
                    'Illinois Bright Start and Bright Directions both qualify',
                    'Non-education withdrawals face 10% penalty plus income tax on earnings',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 6. Irrevocable Trusts */}
            <h2 id="irrevocable-trusts" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Irrevocable Trusts That Remove Assets From Your Estate
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              For families whose estates significantly exceed the $4 million Illinois threshold, annual gifts and 529 contributions — while valuable — may not move the needle enough. Irrevocable trusts are the next tier of estate tax planning. When properly structured, an irrevocable trust removes assets from your taxable estate entirely — along with all future appreciation on those assets — while still potentially allowing some indirect benefit to you or your family.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#547298] p-5 my-6 rounded-r-lg">
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-[#4a708b] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#33414E] mb-1 font-['Plus_Jakarta_Sans']">Why irrevocable trusts are powerful for Illinois planning</p>
                  <p className="text-gray-700 text-sm font-['Plus_Jakarta_Sans'] leading-relaxed">
                    When you transfer $500,000 into an irrevocable trust today and that asset grows to $1.2 million by the time you die, the full $1.2 million is outside your Illinois estate — not just the $500,000 contributed. The tax savings compound with time and investment growth. Illinois does not tax the trust&apos;s income at a special rate merely because the trust was created to reduce estate tax. See our guide on{' '}
                    <Link href="/blog/what-is-an-irrevocable-life-insurance-trust-illinois/" className="text-[#4a708b] underline font-['Plus_Jakarta_Sans']">
                      irrevocable life insurance trusts
                    </Link>{' '}
                    for one common example of this approach.
                  </p>
                </div>
              </div>
            </div>

            <h3 id="ilit" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Irrevocable Life Insurance Trusts (ILITs)
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              An <strong>Irrevocable Life Insurance Trust (ILIT)</strong> is a trust that owns a life insurance policy on your life. Because the trust owns the policy — not you — the death benefit is not included in your taxable estate when you die. This is a critical distinction: a $2 million life insurance policy owned by an ILIT pays $2 million to the trust beneficiaries with no Illinois estate tax. The same policy owned in your own name adds $2 million to your taxable estate.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              You fund the ILIT&apos;s premium payments using the annual gift tax exclusion — typically by making annual gifts to the trust that the trustee then uses to pay premiums. If the trust is properly drafted with &ldquo;Crummey withdrawal rights&rdquo; that allow beneficiaries a brief right to withdraw each gift, the premium payments qualify for the annual exclusion. This technique allows you to pass significant wealth to heirs via life insurance, entirely outside both probate and your taxable estate.
            </p>

            <h3 id="slat" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Spousal Lifetime Access Trusts (SLATs)
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              A <strong>Spousal Lifetime Access Trust (SLAT)</strong> is an irrevocable trust in which one spouse makes a gift to the trust for the benefit of the other spouse and other family members. The trust assets are outside the gifting spouse&apos;s estate — but the other spouse can receive discretionary distributions if needed. This provides a measure of indirect access to the gifted assets while still removing them from both spouses&apos; combined estates.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              SLATs are especially useful when a couple has significant assets but is not comfortable making irrevocable gifts to children or trusts with no access whatsoever. The surviving-spouse beneficiary can access the SLAT funds if needed, providing a safety net while still achieving estate tax reduction. Important caution: if the gifting spouse dies first, the surviving spouse&apos;s access to the SLAT assets continues. But if the beneficiary spouse dies first, the gifting spouse loses that indirect access entirely.
            </p>

            <h3 id="gift-trust" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Irrevocable Gift Trusts for Descendants
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              For families who are comfortable making outright gifts to children or grandchildren but want the assets protected from creditors, divorce, or the beneficiaries&apos; own imprudent spending, an <strong>irrevocable gift trust</strong> (also called a dynasty trust or descendants&apos; trust) holds the gifted assets for the long-term benefit of the family.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Under Illinois law, a trust can last up to 2,000 years — meaning assets transferred into a well-structured Illinois trust today can benefit multiple generations of your family without being included in any descendant&apos;s taxable estate along the way. Each generation&apos;s beneficiary accesses income and principal under the trustee&apos;s discretion, but those assets are protected from their personal creditors and are not included in their own estates when they die.
            </p>

            {/* Mid-article CTA */}
            <div className="bg-[#33414E] rounded-xl p-8 my-10 text-white">
              <h3 className="text-xl font-bold mb-3 font-['Plus_Jakarta_Sans']">
                Want to Know If Your Estate Exceeds the Illinois Threshold?
              </h3>
              <p className="text-white/80 mb-5 text-sm font-['Plus_Jakarta_Sans'] leading-relaxed">
                Illinois Estate Law helps Chicago-area families understand their estate tax exposure and create a gifting strategy that works for their specific situation. Flat-fee pricing so you always know what you&apos;ll pay before we start.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/book-consultation/"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#33414E] font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors text-sm font-['Plus_Jakarta_Sans']"
                >
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services-pricing/"
                  className="inline-flex items-center justify-center gap-2 border border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-colors text-sm font-['Plus_Jakarta_Sans']"
                >
                  View Services &amp; Pricing
                </Link>
              </div>
            </div>

            {/* 7. What Illinois Counts */}
            <h2 id="what-illinois-counts" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              What Illinois Counts as Part of Your Taxable Estate
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              To gift strategically, you need to understand what Illinois actually taxes. The Illinois estate tax is imposed on the <strong>gross estate</strong> — broadly defined to include essentially everything you own or control at death, reduced by certain deductions. Common assets that Illinois includes:
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden my-8">
              <div className="bg-[#33414E] px-6 py-4">
                <h3 className="text-white font-bold text-lg font-['Plus_Jakarta_Sans']">
                  Assets Included in the Illinois Taxable Estate
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-['Plus_Jakarta_Sans']">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-3 px-6 font-bold text-gray-700">Asset Type</th>
                      <th className="text-left py-3 px-4 font-bold text-[#33414E]">Included in IL Estate?</th>
                      <th className="text-left py-3 px-4 font-bold text-[#4a708b]">Gifting Can Help?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      ['Real estate (Illinois)', 'Yes', 'Yes — through deed transfer or trust'],
                      ['Bank accounts in your name', 'Yes', 'Yes — annual gifts reduce balance'],
                      ['Brokerage/investment accounts', 'Yes', 'Yes — annual gifts or irrevocable trusts'],
                      ['Retirement accounts (IRA, 401k)', 'Yes', 'No — must remain in your name'],
                      ['Life insurance you own', 'Yes', 'Yes — ILIT removes it from your estate'],
                      ['Joint tenancy property (your share)', 'Yes (50%)', 'Partial — depends on structure'],
                      ['Revocable living trust assets', 'Yes', 'No — revocable means still yours'],
                      ['Irrevocable trust assets (gifted)', 'No', 'Already removed by the gift'],
                      ['Business interests (closely held)', 'Yes', 'Yes — with valuation discounts available'],
                      ['529 plan accounts', 'No (once contributed)', 'Yes — contributions are completed gifts'],
                    ].map(([asset, included, gifting], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="py-3 px-6 font-medium text-gray-700">{asset}</td>
                        <td className={`py-3 px-4 font-medium ${included === 'Yes' ? 'text-red-600' : included === 'No' ? 'text-green-600' : 'text-amber-600'}`}>{included}</td>
                        <td className={`py-3 px-4 font-medium ${gifting.startsWith('Yes') ? 'text-green-600' : 'text-gray-500'}`}>{gifting}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              One asset that cannot easily be removed through gifting: <strong>retirement accounts</strong>. IRAs and 401(k)s must remain in your name (or a spousal rollover) — you cannot transfer them into an irrevocable trust during your lifetime without triggering taxable income. For families with significant retirement account balances, the estate tax on those accounts is often unavoidable, making it even more important to remove other assets through gifting to stay under the $4 million threshold.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              <strong>Closely held business interests</strong> deserve special mention. When you gift a minority interest in a family LLC or family limited partnership, the gift may qualify for a <strong>valuation discount</strong> — typically 20–40% — because a minority interest lacks control and marketability. This means you can gift more economic value using less of your annual exclusion or lifetime exemption. Business interest gifting is a sophisticated strategy that requires careful coordination between your estate planning attorney and your tax advisor.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#547298] p-5 my-6 rounded-r-lg">
              <div className="flex items-start gap-3">
                <TrendingDown className="w-5 h-5 text-[#4a708b] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#33414E] mb-1 font-['Plus_Jakarta_Sans']">Start gifting early to maximize the compounding benefit</p>
                  <p className="text-gray-700 text-sm font-['Plus_Jakarta_Sans'] leading-relaxed">
                    Gifting $18,000 of appreciated stock today versus waiting ten years means ten additional years of investment growth accumulates outside your estate. Time is a multiplier in estate tax planning. A gift made at age 60 may be two to three times more valuable in estate tax savings than the same gift made at age 75, simply because the removed assets have more time to compound outside your estate.
                  </p>
                </div>
              </div>
            </div>

            {/* 7. FAQ */}
            <h2 id="faq" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4 my-8">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between gap-4"
                  >
                    <span className="font-semibold text-gray-900 font-['Plus_Jakarta_Sans']">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-[#4a708b] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#4a708b] flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 py-4 bg-white border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed font-['Plus_Jakarta_Sans']">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* 8. Next Steps */}
            <h2 id="next-steps" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Next Steps
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              If your estate — or the combined estate you and your spouse will eventually leave — may approach or exceed $4 million, estate tax planning should be a priority, not an afterthought. The strategies described here — annual gifts, direct tuition payments, 529 superfunding, and irrevocable trusts — work best when started early and implemented consistently over time.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              The first step is an honest accounting of everything you own, including retirement accounts, life insurance, real estate, and business interests. The second step is understanding which assets can be moved and which cannot. The third step is building a gifting plan that fits your financial situation, your comfort with irrevocability, and your goals for your heirs.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Illinois Estate Law works with Chicago-area families to design and implement these strategies — from straightforward annual gifting programs to complex irrevocable trust structures. Our <Link href="/chicago-revocable-trusts-lawyer/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">revocable trust services</Link> form the foundation of most plans, while our work on irrevocable trusts addresses the tax-reduction layer. If you are starting from scratch, our <Link href="/chicago-wills-lawyer/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">wills and powers of attorney</Link> ensure the basic documents are in place first. See our <Link href="/services-pricing/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">services and pricing page</Link> for flat-fee details.
            </p>

            <div className="bg-[#33414E] rounded-xl p-8 my-8 text-white">
              <h3 className="text-2xl font-bold mb-4 font-['Plus_Jakarta_Sans']">
                Speak With an Illinois Estate Tax Planning Attorney
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed font-['Plus_Jakarta_Sans']">
                Illinois Estate Law helps Chicago-area families understand their estate tax exposure and implement gifting strategies tailored to their assets, family structure, and planning goals. Free initial consultation, transparent flat-fee pricing.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/book-consultation/"
                  className="inline-flex items-center gap-2 bg-white text-[#4A708B] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg font-['Plus_Jakarta_Sans']"
                >
                  Schedule a Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/chicago-revocable-trusts-lawyer/"
                  className="inline-flex items-center gap-2 bg-white/20 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/30 transition-colors border-2 border-white/30 font-['Plus_Jakarta_Sans']"
                >
                  Revocable Trust Services
                </Link>
              </div>
              <p className="text-white/70 text-sm mt-4 font-['Plus_Jakarta_Sans']">
                Call{' '}
                <a href="tel:3123730731" className="text-white underline">
                  (312) 373-0731
                </a>{' '}
                to speak directly with our team.
              </p>
            </div>

            {/* Related articles */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 my-8">
              <h3 className="font-bold text-[#33414E] mb-3 font-['Plus_Jakarta_Sans']">
                Related Illinois Estate Planning Guides
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  {
                    href: '/blog/illinois-estate-tax-cliff-explained/',
                    label: 'The Illinois Estate Tax Cliff Explained',
                  },
                  {
                    href: '/blog/what-is-an-irrevocable-life-insurance-trust-illinois/',
                    label: 'What Is an Irrevocable Life Insurance Trust in Illinois?',
                  },
                  {
                    href: '/blog/advantages-and-disadvantages-of-revocable-living-trusts-in-illinois/',
                    label: 'Advantages and Disadvantages of Revocable Living Trusts in Illinois',
                  },
                  {
                    href: '/blog/medicaid-planning-and-estate-planning-illinois/',
                    label: 'Medicaid Planning and Estate Planning in Illinois',
                  },
                  {
                    href: '/blog/how-to-fund-a-revocable-living-trust-illinois/',
                    label: 'How to Fund a Revocable Living Trust in Illinois',
                  },
                  {
                    href: '/blog/special-needs-trust-illinois-guide/',
                    label: 'Special Needs Trust in Illinois: A Complete Guide',
                  },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 text-[#4a708b] hover:text-[#33414E] text-sm font-medium hover:underline transition-colors font-['Plus_Jakarta_Sans']"
                  >
                    <ArrowRight className="w-4 h-4 shrink-0" />
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Author bio */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 my-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0">
                  <img
                    src="https://cdn-ilecpfo.nitrocdn.com/uvFiCejjfdsCFXSxffbDXKnABHGMwLAr/assets/images/optimized/rev-82211c7/www.illinoisestatelaw.com/wp-content/uploads/2025/10/IMG_3202.jpg"
                    alt="Mary Liberty - Chicago Estate Planning Attorney"
                    width={200}
                    height={200}
                    className="rounded-lg"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3 text-[#2d3e50] font-['Plus_Jakarta_Sans']">
                    Mary Liberty — Chicago Estate Planning Attorney
                  </h3>
                  <p className="mb-4 text-gray-700 font-['Plus_Jakarta_Sans']">
                    Mary Liberty is a Chicago-based estate planning and probate attorney dedicated to making legal planning accessible, affordable, and stress-free. Through her modern virtual law practice, she helps families and individuals across Illinois create clear, effective plans that protect their assets and their loved ones.
                  </p>
                  <p className="mb-0 text-gray-700 font-['Plus_Jakarta_Sans']">
                    Mary focuses on estate planning, uncontested probate, and her signature partial probate service. Known for her precision, empathy, and plain-language guidance, she operates on a transparent pricing model so clients always know exactly what to expect.
                  </p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-gray-100 rounded-lg p-5 border border-gray-200 my-8">
              <p className="text-xs text-gray-500 font-['Plus_Jakarta_Sans'] leading-relaxed">
                <strong>Disclaimer:</strong> This article is for informational purposes only and does not constitute legal advice. No attorney-client relationship is created by reading this content. Illinois estate tax law, federal gift tax law, and estate planning strategies are complex and highly fact-specific — the appropriate approach depends on your individual assets, family structure, and planning goals, and may change as the law evolves. Consult a licensed Illinois attorney and a qualified tax advisor for guidance tailored to your situation.
              </p>
            </div>

            {/* Final CTA banner */}
            <div className="bg-[#33414E] rounded-lg p-6 my-8">
              <p className="text-lg font-bold text-white mb-3 font-['Plus_Jakarta_Sans']">
                Ready to Start Reducing Your Illinois Estate Tax?
              </p>
              <p className="text-white/90 mb-5 font-['Plus_Jakarta_Sans']">
                Book a free consultation with Illinois Estate Law and put a gifting strategy in place before your estate grows further — protecting more of what you built for the people you care about.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:3123730731"
                  className="inline-block bg-white text-[#2d3e50] font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors text-center font-['Plus_Jakarta_Sans']"
                >
                  CALL (312) 373-0731
                </a>
                <a
                  href="/book-consultation/"
                  className="inline-block bg-transparent text-white font-semibold px-6 py-3 rounded-lg border-2 border-white hover:bg-white/10 transition-colors text-center font-['Plus_Jakarta_Sans']"
                >
                  BOOK A CONSULTATION
                </a>
              </div>
            </div>

            {/* Share buttons */}
            <div className="my-8 pt-8 border-t border-gray-200">
              <p className="text-sm font-semibold mb-3 font-['Plus_Jakarta_Sans']">SHARE THIS POST:</p>
              <div className="flex gap-4">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://www.illinoisestatelaw.com/blog/gifting-strategies-reduce-estate-tax-illinois/')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#1877f2] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                  aria-label="Share on Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent('https://www.illinoisestatelaw.com/blog/gifting-strategies-reduce-estate-tax-illinois/')}&text=${encodeURIComponent('Gifting Strategies to Reduce Your Illinois Estate Tax — annual exclusions, 529 superfunding, and irrevocable trusts explained')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#000000] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                  aria-label="Share on X"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://www.illinoisestatelaw.com/blog/gifting-strategies-reduce-estate-tax-illinois/')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#0077b5] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                  aria-label="Share on LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            <BlogNavigation
              previousPost={previous ? { title: previous.title, url: previous.url } : undefined}
              nextPost={next ? { title: next.title, url: next.url } : undefined}
            />

            <RelatedArticles
              articles={relatedPosts.map((post) => ({
                title: post.title,
                url: post.url,
                date: post.date,
                excerpt: post.excerpt,
              }))}
            />
          </article>

          <div className="border-t border-gray-300 pt-8 mb-8 mt-8">
            <BlogContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
