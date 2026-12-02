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
  Shield,
  Users,
  BookOpen,
  Gavel,
} from 'lucide-react';
import TableOfContents from '@/components/blog/TableOfContents';
import BlogNavigation from '@/components/blog/BlogNavigation';
import RelatedArticles from '@/components/blog/RelatedArticles';
import BlogContactForm from '@/components/blog/BlogContactForm';
import { getBlogPost, getAdjacentPosts, getRelatedPosts } from '@/lib/blog-posts-data';

const SLUG = 'how-to-make-a-will-in-illinois';

export default function Page() {
  const currentPost = getBlogPost(SLUG);
  const { previous, next } = getAdjacentPosts(SLUG);
  const relatedPosts = getRelatedPosts(SLUG, 3);

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const tocItems = [
    { id: 'article-summary', title: 'Article Summary', level: 2, numeration: '1' },
    { id: 'what-is-a-will', title: 'What Is a Will in Illinois?', level: 2, numeration: '2' },
    {
      id: 'step-by-step',
      title: 'How to Make a Will in Illinois: Step by Step',
      level: 2,
      numeration: '3',
      children: [
        { id: 'step-1-take-stock', title: 'Step 1: Take Stock of Your Assets and Family', level: 3, numeration: '3.1' },
        { id: 'step-2-choose-executor', title: 'Step 2: Choose an Executor', level: 3, numeration: '3.2' },
        { id: 'step-3-name-beneficiaries', title: 'Step 3: Name Your Beneficiaries', level: 3, numeration: '3.3' },
        { id: 'step-4-guardians', title: 'Step 4: Name a Guardian for Minor Children', level: 3, numeration: '3.4' },
        { id: 'step-5-draft', title: 'Step 5: Draft the Will', level: 3, numeration: '3.5' },
        { id: 'step-6-execute', title: 'Step 6: Sign and Execute the Will Properly', level: 3, numeration: '3.6' },
        { id: 'step-7-store', title: 'Step 7: Store Your Will Safely', level: 3, numeration: '3.7' },
      ],
    },
    { id: 'legal-requirements', title: 'Illinois Will Requirements: What Makes It Legal', level: 2, numeration: '4' },
    { id: 'what-to-include', title: 'What to Include in an Illinois Will', level: 2, numeration: '5' },
    { id: 'common-mistakes', title: 'Common Mistakes That Invalidate an Illinois Will', level: 2, numeration: '6' },
    { id: 'will-vs-trust', title: 'Will vs. Revocable Living Trust: Which Do You Need?', level: 2, numeration: '7' },
    { id: 'faq', title: 'Frequently Asked Questions', level: 2, numeration: '8' },
    { id: 'next-steps', title: 'Next Steps', level: 2, numeration: '9' },
  ];

  const faqs = [
    {
      question: 'Do I need a lawyer to make a will in Illinois?',
      answer:
        'Illinois law does not require you to use an attorney to create a will. However, attorney-drafted wills are far more likely to hold up in court, correctly dispose of all your property, and reflect your actual intentions. DIY online wills frequently contain errors — wrong witnesses, ambiguous language, missing residuary clauses — that only come to light during probate, when nothing can be fixed. For most Illinois families, the cost of having an attorney draft a will is modest compared to the cost of a contested probate or a bequest that fails. Illinois Estate Law offers flat-fee will drafting so you know the price upfront.',
    },
    {
      question: 'How many witnesses do I need to sign my will in Illinois?',
      answer:
        'Illinois law requires two adult witnesses who sign the will in the presence of the testator and in the presence of each other. 755 ILCS 5/4-3. The witnesses should not be named beneficiaries in the will — an interested witness can still validate the will, but their bequest may be voided or reduced under Illinois law. Best practice is to use two disinterested adults (people who receive nothing under the will) as witnesses.',
    },
    {
      question: 'Does a will in Illinois need to be notarized?',
      answer:
        'Illinois does not require notarization for a will to be valid. However, adding a "self-proving affidavit" — a notarized statement signed by the testator and both witnesses — is strongly recommended. A self-proving will is presumed valid during probate without requiring the witnesses to testify in court. Without it, the probate court may need to track down both witnesses to verify their signatures before admitting the will, which adds time, cost, and uncertainty to the process.',
    },
    {
      question: 'Can I write my own handwritten will in Illinois?',
      answer:
        'Illinois does not recognize holographic (handwritten, unwitnessed) wills as valid. Even if a will is entirely handwritten in the testator\'s own handwriting and genuinely reflects their wishes, it is invalid under Illinois law unless it meets all the standard requirements: in writing, signed by the testator, and witnessed by two adults. Some states do recognize holographic wills — Illinois is not one of them. A handwritten will without proper witnesses will be treated as if no will exists, and the estate will pass under Illinois intestacy laws.',
    },
    {
      question: 'What happens to my will during probate in Illinois?',
      answer:
        'After you die, your executor files the original will with the Circuit Court in the county where you lived — typically the Cook County Probate Division for Chicago-area residents. The court reviews the will, confirms its validity, and issues Letters of Office appointing the executor. The executor then notifies creditors, pays valid debts and taxes, and distributes the remaining estate to beneficiaries as the will directs. Illinois probate for a straightforward estate typically takes 9 to 18 months. Assets that have beneficiary designations — retirement accounts, life insurance, payable-on-death bank accounts — do not go through probate regardless of what the will says.',
    },
    {
      question: 'How often should I update my will in Illinois?',
      answer:
        'Review your will any time a major life event occurs: marriage, divorce, the birth of a child or grandchild, the death of a named beneficiary or executor, a significant change in assets, or a move to a new state. Beyond life events, a general review every three to five years is a good habit — tax laws change, family dynamics shift, and assets accumulate or are sold. Illinois law automatically revokes certain bequests on divorce (755 ILCS 5/4-7), but many other changes require a formal amendment (called a codicil) or a complete new will. When in doubt, consult an estate planning attorney rather than crossing out or writing over an existing will.',
    },
  ];

  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Make a Will in Illinois: Step-by-Step Guide',
    description:
      'A complete guide to making a legally valid will in Illinois — what to include, the two-witness requirement, execution steps, and common mistakes to avoid.',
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
    datePublished: '2026-12-02',
    dateModified: '2026-12-02',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.illinoisestatelaw.com/blog/how-to-make-a-will-in-illinois/',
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
                  10 min read
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white font-['Plus_Jakarta_Sans'] leading-tight">
                How to Make a Will in Illinois: Step-by-Step Guide
              </h1>
              <p className="text-xl text-white/90 font-['Plus_Jakarta_Sans'] leading-relaxed mt-6">
                Creating a will is one of the most important things you can do for your family. This guide walks through every step — from deciding what to include to signing it correctly — so your Illinois will is legally valid and does exactly what you intend.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-white/80 font-['Plus_Jakarta_Sans'] text-sm mt-6">
                <span>By Mary Liberty, Estate Planning Attorney</span>
                <span>&bull;</span>
                <time>December 2, 2026</time>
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
                <FileText className="w-6 h-6 text-[#4a708b] flex-shrink-0 mt-1" />
                <div>
                  <p className="mb-4 font-semibold text-lg font-['Plus_Jakarta_Sans']">
                    A valid Illinois will requires a written document, your signature, and two adult witnesses who sign in your presence and in each other&apos;s presence.
                  </p>
                  <p className="mb-4 font-['Plus_Jakarta_Sans']">
                    Without a will, Illinois intestacy law decides who inherits your property — and those rules may not reflect your wishes. A will lets you name the people who receive your assets, choose who manages your estate, and name a guardian for your minor children. It also gives your family a clear roadmap that reduces conflict and simplifies probate.
                  </p>
                  <p className="mb-0 font-['Plus_Jakarta_Sans']">
                    This guide covers every step of making a will in Illinois, the legal requirements that make it valid, what to include, and when a revocable living trust makes more sense than a will alone.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick reference */}
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 my-8">
              <h3 className="font-bold text-[#33414E] text-lg mb-4 font-['Plus_Jakarta_Sans']">
                Illinois Will Basics at a Glance
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: 'Written document, testator signature, two adult witnesses', type: 'What Makes It Valid', color: 'blue' },
                  { label: 'Must be in writing — handwritten (holographic) wills are NOT valid', type: 'Key Illinois Rule', color: 'amber' },
                  { label: 'Without a will, Illinois intestacy law controls who inherits', type: 'What Happens Without One', color: 'green' },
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
                      className={`text-base font-bold mb-1 font-['Plus_Jakarta_Sans'] ${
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

            {/* 2. What Is a Will */}
            <h2 id="what-is-a-will" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              What Is a Will in Illinois?
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              A <strong>will</strong> — formally called a <strong>last will and testament</strong> — is a legal document that states how you want your property distributed after you die, who you want to manage your estate (the executor), and, if you have minor children, who should raise them (the guardian). In Illinois, wills are governed by the Probate Act of 1975, 755 ILCS 5.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              A will only controls <strong>probate assets</strong> — property held in your name alone, without a beneficiary designation or joint ownership arrangement. Assets that pass by beneficiary designation (retirement accounts, life insurance policies, payable-on-death bank accounts) or by operation of law (joint tenancy property) pass directly to the named beneficiary or surviving owner, regardless of what your will says. Understanding this boundary is essential: a will is not a catch-all that controls every asset you own.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              If you die without a will in Illinois — a situation called dying <strong>intestate</strong> — the state&apos;s intestacy laws (755 ILCS 5/2-1) decide who inherits your probate estate. The rules follow a strict family hierarchy that often does not match what most people would choose. Unmarried partners receive nothing. Close friends receive nothing. Estranged relatives may inherit over people you actually care about. A will is the only way to override these default rules.
            </p>

            {/* 3. Step by Step */}
            <h2 id="step-by-step" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              How to Make a Will in Illinois: Step by Step
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Making a valid, effective will involves more than just deciding who gets what. Here is a practical walkthrough of every step — from your first planning conversation to the moment you lock the signed original in a safe place.
            </p>

            <h3 id="step-1-take-stock" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Step 1: Take Stock of Your Assets and Family
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Before you can write a will, you need a clear picture of what you own and who matters most to you. Begin with a simple inventory: real estate, bank accounts, investment accounts, retirement accounts, life insurance policies, vehicles, business interests, and personal property of significant value. For each asset, note whether it already has a beneficiary designation or is owned jointly — those assets pass outside your will and do not need to be addressed in it.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              At the same time, think through your family situation. Do you have minor children who need a guardian? A spouse or partner whose financial security depends on your estate plan? Beneficiaries with special needs who might lose government benefits if they receive a direct inheritance? Adult children from multiple relationships? These circumstances shape both what your will says and whether a will alone is sufficient or whether a trust should be part of your plan.
            </p>

            <h3 id="step-2-choose-executor" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Step 2: Choose an Executor
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Your <strong>executor</strong> (also called a personal representative) is the person who carries out the instructions in your will. They file the probate petition, notify creditors, pay debts and taxes, manage estate assets during administration, and ultimately distribute what remains to your beneficiaries. It is a real job that takes time — typically 9 to 18 months for a straightforward Illinois estate.
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 my-6">
              <h4 className="font-bold text-[#33414E] mb-4 font-['Plus_Jakarta_Sans']">What to Look for in an Illinois Executor</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Organized and comfortable with paperwork and deadlines',
                  'Honest and fair-minded toward all beneficiaries',
                  'Available to dedicate meaningful time over 12–18 months',
                  'Willing to work with attorneys, courts, and financial institutions',
                  'Preferably lives in or near Illinois for practical access',
                  'Younger than you — name at least one backup in case they cannot serve',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-gray-700 font-['Plus_Jakarta_Sans']">
                    <CheckCircle2 className="w-4 h-4 text-[#4a708b] mt-0.5 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Under Illinois law (755 ILCS 5/6-13), any person 18 or older who is a resident of Illinois, or a nonresident who is a spouse, descendant, or sibling of the testator, may serve as executor. There is no requirement that the executor be an attorney or financial professional — but those qualities help. Always name at least one successor executor in case your first choice cannot serve.
            </p>

            <h3 id="step-3-name-beneficiaries" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Step 3: Name Your Beneficiaries
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Your will should clearly identify every person or organization you want to receive a share of your estate. Use full legal names (not nicknames) and, where helpful, add identifying details like a relationship, address, or date of birth to avoid confusion between people with the same name. For organizations — charities, churches, universities — use the full legal entity name and consider including their tax ID number.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Every will should include a <strong>residuary clause</strong> — a catch-all provision that covers everything not explicitly addressed elsewhere in the will. Without a residuary clause, any assets not specifically mentioned (including things you acquire after the will is signed) pass under Illinois intestacy law, potentially to people you never intended to benefit.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Think carefully about what happens if a beneficiary dies before you do. Illinois has a <strong>lapse statute</strong> (755 ILCS 5/4-11) that provides a default rule for certain predeceased beneficiaries, but it does not cover every situation. Naming contingent (backup) beneficiaries for each bequest eliminates ambiguity and ensures your wishes are carried out regardless of who survives you.
            </p>

            <h3 id="step-4-guardians" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Step 4: Name a Guardian for Minor Children
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              If you have children under 18, naming a <strong>guardian</strong> in your will is one of the most important decisions you can make. If both parents die without naming a guardian, the Illinois probate court decides who raises your children — a process that can be contested, delayed, and deeply stressful for the family.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Your will can name a guardian of the person (responsible for the child&apos;s day-to-day care) and a guardian of the estate (responsible for managing any assets the child inherits until they reach adulthood). These can be the same person or different people, depending on your family&apos;s circumstances. Courts give significant weight to a parent&apos;s named guardian but are not legally bound by it — the judge must ultimately find the arrangement is in the child&apos;s best interests.
            </p>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-5 my-6 rounded-r-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-800 mb-1 font-['Plus_Jakarta_Sans']">Consider a trust for children&apos;s inheritances</p>
                  <p className="text-amber-700 text-sm font-['Plus_Jakarta_Sans'] leading-relaxed">
                    If you leave money directly to a minor child through your will, the probate court will appoint a guardian of the estate to manage those funds — which involves ongoing court oversight, accounting requirements, and fees. A better approach for most Illinois families is to leave assets for minor children in a testamentary trust or a funded revocable living trust, with a trustee you choose and terms you set, rather than handing control to the court system.
                  </p>
                </div>
              </div>
            </div>

            <h3 id="step-5-draft" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Step 5: Draft the Will
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Once you know what you want your will to accomplish, it needs to be put into the proper legal form. A will must be in writing — Illinois does not recognize oral wills or handwritten (holographic) wills that lack proper witnesses. The document must include the core provisions your plan requires: identification of the testator, revocation of prior wills, specific bequests, the residuary clause, the executor appointment, and any trust or guardian provisions needed.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              An attorney-drafted will is strongly preferable for most Illinois families. Online will templates are inexpensive but frequently contain errors — wrong witnesses, ambiguous language, missing clauses — that only surface during probate, when nothing can be corrected. The cost of having an Illinois estate planning attorney draft your will is typically modest compared to the legal fees generated by a defective will during administration.
            </p>

            <h3 id="step-6-execute" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Step 6: Sign and Execute the Will Properly
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Signing your will correctly is not optional — it is what makes the document legally enforceable. Under 755 ILCS 5/4-3, an Illinois will must be:
            </p>

            <div className="space-y-3 my-6">
              {[
                {
                  title: 'In writing',
                  detail: 'The will must be a written document. Illinois does not recognize oral wills or electronic wills at this time.',
                },
                {
                  title: 'Signed by the testator',
                  detail: 'You must sign the will at its end. If you are physically unable to sign, another person may sign at your direction and in your presence — but this requires care and is best done with an attorney present.',
                },
                {
                  title: 'Witnessed by two adults',
                  detail: 'Two witnesses — each at least 18 years old — must sign the will in your presence and in each other\'s presence. They should not be named beneficiaries. The witnesses are confirming that you signed voluntarily and appeared to be of sound mind.',
                },
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-5 bg-white">
                  <div className="flex items-start gap-4">
                    <span className="bg-[#33414E] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 font-['Plus_Jakarta_Sans']">
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-[#33414E] text-sm mb-1 font-['Plus_Jakarta_Sans']">{item.title}</h4>
                      <p className="text-gray-700 text-sm leading-relaxed font-['Plus_Jakarta_Sans']">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Although notarization is not required for a valid Illinois will, adding a <strong>self-proving affidavit</strong> — a notarized statement signed by the testator and both witnesses — is strongly recommended. A self-proving will can be admitted to probate without requiring the witnesses to appear in court, which saves time and avoids complications if witnesses are difficult to locate years later.
            </p>

            <h3 id="step-7-store" className="text-xl font-bold mt-8 mb-3 font-['Plus_Jakarta_Sans']">
              Step 7: Store Your Will Safely
            </h3>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              An original signed will that cannot be found after your death may be treated as revoked under Illinois law. Store the original in a secure, accessible location — a fireproof safe at home, a bank safe deposit box (provided someone has access after your death), or with your attorney&apos;s office. Tell your executor where the original is kept. Keep only the original, not multiple signed originals, which can create confusion about which version controls.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Make copies for your records and share one with your executor, but be clear that the copy is not the controlling document. If you later revoke or update your will, destroy prior versions to prevent confusion.
            </p>

            {/* 4. Legal Requirements */}
            <h2 id="legal-requirements" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Illinois Will Requirements: What Makes It Legal
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Illinois sets a clear statutory standard for a valid will under 755 ILCS 5/4-3. Any will that fails to meet these requirements will be rejected by the probate court, leaving the estate to pass under intestacy law as though no will existed.
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 my-8">
              <div className="flex items-start gap-4">
                <Gavel className="w-8 h-8 text-[#4a708b] flex-shrink-0 mt-1" />
                <div className="w-full">
                  <h4 className="font-bold text-[#33414E] mb-4 font-['Plus_Jakarta_Sans']">
                    Illinois Will Validity Requirements (755 ILCS 5/4-3)
                  </h4>
                  <div className="space-y-4">
                    {[
                      {
                        rule: 'Testator must be at least 18 years old',
                        detail: 'Illinois law requires the person making the will (the testator) to be at least 18 years of age.',
                      },
                      {
                        rule: 'Testator must be of sound mind',
                        detail: 'The testator must have testamentary capacity: understanding what a will is, knowing the nature and extent of their property, knowing who their natural heirs are, and understanding how the will distributes property among them.',
                      },
                      {
                        rule: 'Will must be in writing',
                        detail: 'Illinois does not recognize oral or electronic wills. The document must be physically written or printed.',
                      },
                      {
                        rule: 'Signed by the testator',
                        detail: 'The testator must sign at the end of the will. A proxy signature (by another person at the testator\'s direction and in their presence) is allowed when the testator is physically incapable of signing.',
                      },
                      {
                        rule: 'Two adult witnesses',
                        detail: 'Two witnesses, each at least 18 years old, must sign the will in the presence of the testator and in each other\'s presence. Witnesses should ideally not be beneficiaries.',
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
              </div>
            </div>

            {/* 5. What to Include */}
            <h2 id="what-to-include" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              What to Include in an Illinois Will
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              A thorough Illinois will typically includes the following provisions. Some are legally required; others are strongly recommended to prevent ambiguity and reduce the risk of disputes:
            </p>

            <div className="grid md:grid-cols-2 gap-4 my-6">
              <div className="bg-[#33414E] text-white rounded-xl p-5">
                <BookOpen className="w-6 h-6 mb-3 opacity-80" />
                <h4 className="font-bold text-base mb-3 font-['Plus_Jakarta_Sans']">Core Provisions</h4>
                <ul className="space-y-2 text-sm text-white/85 font-['Plus_Jakarta_Sans']">
                  {[
                    'Introduction identifying you and your location',
                    'Revocation of all prior wills and codicils',
                    'Specific bequests (particular items or sums to named people)',
                    'Residuary clause (catch-all for everything else)',
                    'Appointment of executor and successor executor',
                    'Guardian nomination for minor children (if any)',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#4A708B] text-white rounded-xl p-5">
                <Shield className="w-6 h-6 mb-3 opacity-80" />
                <h4 className="font-bold text-base mb-3 font-['Plus_Jakarta_Sans']">Recommended Additions</h4>
                <ul className="space-y-2 text-sm text-white/85 font-['Plus_Jakarta_Sans']">
                  {[
                    'Contingent beneficiaries (in case a primary beneficiary dies first)',
                    'Self-proving affidavit for easier probate admission',
                    'Executor powers clause (waiving bond, allowing independent administration)',
                    'Trust provisions for minor or incapacitated beneficiaries',
                    'No-contest (in terrorem) clause to deter frivolous challenges',
                    'Pet care provisions or reference to a separate pet trust',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 6. Common Mistakes */}
            <h2 id="common-mistakes" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Common Mistakes That Invalidate an Illinois Will
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Even a well-intentioned will can fail to accomplish what you intended if it contains technical defects or omissions. These are the mistakes Illinois estate planning attorneys see most often:
            </p>

            <div className="space-y-4 my-8">
              {[
                {
                  title: 'Using an interested witness',
                  body: 'Under 755 ILCS 5/4-6, a will is not automatically invalid because a beneficiary witnessed it — but the interested witness\'s bequest may be voided or reduced to their intestate share. Use disinterested witnesses (people who receive nothing under the will) to eliminate any risk.',
                  color: 'amber',
                },
                {
                  title: 'Signing only copies instead of the original',
                  body: 'Only the original signed will is admissible to probate in Illinois. If you sign copies but not an original, or if the original cannot be located, the will may be treated as revoked. Always sign a single original and keep it safe.',
                  color: 'amber',
                },
                {
                  title: 'Handwriting changes or cross-outs on the signed will',
                  body: 'Writing on a signed will — crossing out provisions, adding handwritten notes, changing dollar amounts — creates ambiguity and may invalidate the altered portions. To change your will, execute a formal codicil (amendment) or draft a new will that expressly revokes the old one.',
                  color: 'amber',
                },
                {
                  title: 'Forgetting the residuary clause',
                  body: 'Without a residuary clause, any asset not specifically mentioned in the will — including property acquired after the will is signed — falls into intestacy. A single sentence covering "all remaining property" closes this gap entirely.',
                  color: 'blue',
                },
                {
                  title: 'Failing to update the will after major life changes',
                  body: 'Illinois law automatically revokes a will\'s gifts to a former spouse after divorce (755 ILCS 5/4-7), but it does not automatically account for new children, changed asset values, the death of a named executor, or a beneficiary\'s changed circumstances. Reviewing your will after every major life event protects your intentions.',
                  color: 'blue',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`rounded-xl border p-6 ${
                    item.color === 'amber' ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <h3 className="font-bold text-gray-900 text-base mb-2 font-['Plus_Jakarta_Sans']">{item.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed font-['Plus_Jakarta_Sans']">{item.body}</p>
                </div>
              ))}
            </div>

            {/* Mid-article CTA */}
            <div className="bg-[#33414E] rounded-xl p-8 my-10 text-white">
              <h3 className="text-xl font-bold mb-3 font-['Plus_Jakarta_Sans']">
                Ready to Create an Illinois Will?
              </h3>
              <p className="text-white/80 mb-5 text-sm font-['Plus_Jakarta_Sans'] leading-relaxed">
                Illinois Estate Law helps Chicago-area individuals and families create clear, legally valid wills — drafted correctly, executed properly, and integrated with beneficiary designations and powers of attorney. Flat-fee pricing so you always know what you&apos;ll pay before we start.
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

            {/* 7. Will vs. Trust */}
            <h2 id="will-vs-trust" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Will vs. Revocable Living Trust: Which Do You Need?
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              For many Illinois families, the question is not simply whether to have a will — it is whether a will alone is sufficient, or whether a <Link href="/chicago-revocable-trusts-lawyer/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">revocable living trust</Link> should be the centerpiece of the plan, with a will serving a supporting role.
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden my-8">
              <div className="bg-[#33414E] px-6 py-4">
                <h3 className="text-white font-bold text-lg font-['Plus_Jakarta_Sans']">
                  Will vs. Revocable Living Trust: Key Differences
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-['Plus_Jakarta_Sans']">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-3 px-6 font-bold text-gray-700">Factor</th>
                      <th className="text-left py-3 px-4 font-bold text-[#33414E]">Will Only</th>
                      <th className="text-left py-3 px-4 font-bold text-[#4a708b]">Revocable Living Trust</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      ['Goes through probate?', 'Yes — all probate assets must pass through the Circuit Court', 'No — trust assets pass privately to beneficiaries'],
                      ['Privacy', 'Public court record once filed', 'Private — trust is never filed with a court'],
                      ['Incapacity protection', 'None — only takes effect at death', 'Yes — successor trustee steps in without court involvement'],
                      ['Multiple states?', 'May require ancillary probate in each state', 'Trust avoids out-of-state probate entirely'],
                      ['Cost to administer', 'Probate fees, court costs, and attorney fees', 'No probate; administration costs are typically lower'],
                      ['When assets transfer', 'After probate concludes (9–18 months)', 'Quickly after death — often within weeks'],
                      ['Upfront cost', 'Lower — a will is simpler to draft', 'Higher — trust requires more drafting and funding'],
                    ].map(([factor, will, trust], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="py-3 px-6 font-medium text-gray-700">{factor}</td>
                        <td className="py-3 px-4 text-gray-600">{will}</td>
                        <td className="py-3 px-4 text-gray-600">{trust}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              A will is a sound starting point for anyone who currently lacks any estate plan. For Illinois residents who own real estate, have significant assets, want to avoid probate, or need incapacity protection, a <Link href="/chicago-revocable-trusts-lawyer/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">revocable living trust</Link> combined with a <Link href="/chicago-wills-lawyer/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">pour-over will</Link> is usually the more complete solution. The two documents work together: the trust holds and distributes most of your estate, while the pour-over will captures anything left outside the trust and directs it into the trust through probate.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              Whatever structure you choose, combine your will or trust with a <Link href="/chicago-powers-of-attorney-lawyer/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">durable power of attorney for property</Link> and a healthcare power of attorney. These documents give a trusted person the authority to manage your finances and make medical decisions if you become incapacitated — coverage that a will, by itself, provides no protection against.
            </p>

            {/* 8. FAQ */}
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

            {/* 9. Next Steps */}
            <h2 id="next-steps" className="text-2xl font-bold mt-12 mb-4 font-['Plus_Jakarta_Sans']">
              Next Steps
            </h2>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              If you do not have a will, the most important next step is simply to get started. Many Illinois families put off creating a will because it feels complicated or uncomfortable — but the process is straightforward, especially with a knowledgeable attorney guiding it. A basic will plan can typically be completed in a single consultation and a brief review-and-signing meeting.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              If you already have a will but have not reviewed it in several years — or since a marriage, divorce, birth, death, or major asset change — now is the right time for a checkup. Illinois Estate Law reviews existing estate plans and can prepare updates, codicils, or entirely new documents as your situation requires. See our <Link href="/services-pricing/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">services and pricing page</Link> for a full list of what we offer and what it costs.
            </p>

            <p className="mb-6 font-['Plus_Jakarta_Sans']">
              For Illinois residents with real estate, significant assets, or minor children, a conversation about whether a <Link href="/chicago-revocable-trusts-lawyer/" className="text-[#4a708b] hover:underline font-medium font-['Plus_Jakarta_Sans']">revocable living trust</Link> belongs in your plan alongside your will is worth having before the documents are drafted. The choice between a will-only plan and a trust-centered plan shapes every other decision — and it is easier to design the plan correctly from the start than to retrofit a trust later.
            </p>

            <div className="bg-[#33414E] rounded-xl p-8 my-8 text-white">
              <h3 className="text-2xl font-bold mb-4 font-['Plus_Jakarta_Sans']">
                Speak With an Illinois Will Attorney
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed font-['Plus_Jakarta_Sans']">
                Illinois Estate Law helps Chicago-area individuals and families create clear, legally valid wills — and complete estate plans that include powers of attorney, trusts, and beneficiary designation reviews. Book a free consultation to get started. Transparent flat-fee pricing with no surprises.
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
                  href="/chicago-wills-lawyer/"
                  className="inline-flex items-center gap-2 bg-white/20 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/30 transition-colors border-2 border-white/30 font-['Plus_Jakarta_Sans']"
                >
                  Wills &amp; Estate Planning Services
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
                    href: '/blog/what-makes-a-will-valid-in-illinois/',
                    label: 'What Makes a Will Valid in Illinois?',
                  },
                  {
                    href: '/blog/illinois-inheritance-laws-dying-without-a-will/',
                    label: 'Illinois Inheritance Laws: Dying Without a Will',
                  },
                  {
                    href: '/blog/advantages-and-disadvantages-of-revocable-living-trusts-in-illinois/',
                    label: 'Advantages and Disadvantages of Revocable Living Trusts in Illinois',
                  },
                  {
                    href: '/blog/trustee-vs-executor-illinois/',
                    label: 'Trustee vs. Executor in Illinois: Roles, Duties, and Which You Need',
                  },
                  {
                    href: '/blog/what-is-a-pour-over-will-illinois/',
                    label: 'What Is a Pour-Over Will in Illinois?',
                  },
                  {
                    href: '/blog/what-is-a-simple-estate-plan-in-chicago-illinois/',
                    label: 'What Is a Simple Estate Plan in Chicago, Illinois?',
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
                <strong>Disclaimer:</strong> This article is for informational purposes only and does not constitute legal advice. No attorney-client relationship is created by reading this content. Illinois will and estate planning law is complex and fact-specific — the right estate planning structure depends on your individual assets, family circumstances, and planning goals. Consult a licensed Illinois attorney for guidance tailored to your situation.
              </p>
            </div>

            {/* Final CTA banner */}
            <div className="bg-[#33414E] rounded-lg p-6 my-8">
              <p className="text-lg font-bold text-white mb-3 font-['Plus_Jakarta_Sans']">
                Ready to Create a Will in Illinois?
              </p>
              <p className="text-white/90 mb-5 font-['Plus_Jakarta_Sans']">
                Book a free consultation with Illinois Estate Law and put a legally valid, comprehensive will in place — giving your family the clarity and protection they deserve.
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
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://www.illinoisestatelaw.com/blog/how-to-make-a-will-in-illinois/')}`}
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
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent('https://www.illinoisestatelaw.com/blog/how-to-make-a-will-in-illinois/')}&text=${encodeURIComponent('How to Make a Will in Illinois — a complete step-by-step guide to creating a legally valid will')}`}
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
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://www.illinoisestatelaw.com/blog/how-to-make-a-will-in-illinois/')}`}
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
