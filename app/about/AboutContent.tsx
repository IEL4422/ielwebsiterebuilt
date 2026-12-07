'use client';

import { CONTESTED, usd } from '@/lib/pricing';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { InnerPageHero } from '@/components/layout/InnerPageHero';

interface TeamMember {
  name: string;
  title: string;
  email?: string;
  photo: string;
  photoPosition?: string;
  badge?: string;
  bio: string[];
  education?: { school: string; degrees: string[] }[];
  barAdmissions?: string[];
  memberships?: string[];
}

const attorneys: TeamMember[] = [
  {
    name: 'Mary Liberty',
    title: 'Founding Attorney & Owner',
    email: 'mary@illinoisestatelaw.com',
    photo: 'https://i.imgur.com/6wIB2nu.jpeg',
    bio: [
      "Mary Liberty is a Chicago-based estate planning and probate attorney who blends modern convenience with genuine human connection. She founded her virtual law practice with one mission in mind: to make high-quality legal planning accessible, affordable, and stress-free for families.",
      "Her work focuses on estate planning, probate, and her unique partial probate service, which helps clients smoothly transition their case from another attorney when communication or costs have become a problem. She's known for handling these matters with precision, empathy, and a dedication to clear communication.",
      `Unlike traditional firms, Mary offers transparent fixed pricing. Contested probate starts with ${usd(CONTESTED.probateInitialFlatFee)} and contested guardianship starts with ${usd(CONTESTED.guardianshipInitialFlatFee)}, each a flat fee for a defined initial scope—not the entire contest. Contested cases may incur additional flat fees only when listed litigation events actually occur. Every client receives a written scope and price before work begins. And because her practice is entirely online, you can complete your legal process, from consultation to signed documents, without leaving your home.`,
      "Mary works with a wide range of clients, from young parents naming guardians for the first time to blended families navigating complex dynamics. She is especially trusted by busy, tech-savvy professionals who appreciate her responsiveness, clear explanations, and ability to guide them through sensitive decisions without unnecessary stress.",
      "Clients often describe Mary as approachable, detail-oriented, and refreshingly transparent. They know she will respond quickly, explain everything in plain language, and take the time to understand their goals before recommending a solution.",
      "When she's not practicing law, Mary enjoys spending time with her family and her husband, going on adventures with her dog Margo, traveling, trying new restaurants, watching movies, and reading all types of books.",
    ],
    education: [
      { school: 'University of Illinois Urbana-Champaign', degrees: ["Bachelor's degree, Political Science & Social Work"] },
      { school: 'Loyola University Chicago School of Law', degrees: ['Doctor of Law (J.D.), Cum Laude'] },
    ],
    barAdmissions: ['Illinois'],
  },
  {
    name: 'Yassmin Koudmani',
    title: 'Senior Attorney',
    email: 'yassmin@illinoisestatelaw.com',
    photo: 'https://i.imgur.com/awwM5UZ.jpeg',
    badge: '🌐 Fluent in Arabic',
    bio: [
      "Yassmin is an estate planning and real estate Chicago-area attorney who helps clients plan for the future with clarity and confidence. Whether a client is buying their first home, growing a real estate portfolio, or making sure their loved ones are taken care of after passing, Yassmin is committed to making the process as seamless and stress-free as possible.",
      "Her estate planning work ranges from straightforward plans designed to keep assets out of probate, to more intricate strategies for business owners looking to protect what they have built. She works with clients to ensure that their estate plan is not only legally efficient, but also tailored to their specific wants and needs. On the real estate side, she provides practical seller-side guidance for represented sales and For Sale By Owner transactions.",
      "Yassmin is proud to serve Chicagoland's vibrant and diverse communities, offering counsel that is not only legally sound but culturally aware and personally attentive. She believes that every client deserves to feel informed, respected, and confident in the decisions that shape their family's future.",
      "Outside of the office, you will find Yassmin enjoying time with her family, experimenting with new recipes, and painting.",
    ],
    education: [
      { school: 'Columbia University in the City of New York', degrees: ["Bachelor's Degree, Political Science & Middle Eastern and South Asian Studies"] },
      { school: 'DePaul University College of Law', degrees: ['Doctor of Law (J.D.)'] },
    ],
    barAdmissions: ['Illinois'],
  },
  {
    name: 'Alex Siciliano',
    title: 'Senior Attorney',
    email: 'alex@illinoisestatelaw.com',
    photo: '/attorneys/alex-siciliano.jpg',
    bio: [
      "Alexandra (Alex) Siciliano is an experienced probate, estate planning, and residential real estate attorney. Alex recognizes that these matters can be challenging and approaches each client with compassion. She is committed to proactive communication, ensuring clients are informed and understand case processes.",
      "Alex has been licensed to practice in Illinois since 2017. Her work includes guiding families through decedent and guardianship probate matters, preparing petitions and court filings, and appearing in the Cook, DuPage, and Kane County courts. She also counsels clients on estate planning, drafting wills, trusts, and powers of attorney, and has represented buyers and sellers in residential real estate transactions from contract through closing. Alex has trained new attorneys and law clerks, and she leads Illinois Estate Law's law clerk program.",
      "Alex earned her Juris Doctor from DePaul University College of Law and her Bachelor of Arts in Sociology, with a concentration in Law, Crime and Criminology and a minor in History, from DePaul University, graduating cum laude. She is a member of the Illinois State Bar Association.",
      "In her free time, Alex enjoys caring for dogs, both at the local animal shelter where she volunteers and at home with the one she couldn't resist adopting.",
    ],
    education: [
      { school: 'DePaul University', degrees: ['Bachelor of Arts, Sociology, Cum Laude', 'Concentration in Law, Crime and Criminology', 'Minor in History'] },
      { school: 'DePaul University College of Law', degrees: ['Juris Doctor (J.D.)'] },
    ],
    barAdmissions: ['Illinois'],
    memberships: ['Illinois State Bar Association'],
  },
  {
    name: 'Arlo Harmon',
    title: 'Associate Attorney',
    email: 'arlo@illinoisestatelaw.com',
    photo: '/attorneys/arlo-harmon.jpg',
    bio: [
      "I'm Arlo Harmon, an Illinois-licensed attorney based in the Greater Chicago Area. I earned my law degree from Northern Illinois University College of Law, located in DeKalb, Illinois.",
      "My specialty is trusts and estates, and I assist clients with a wide range of matters, from simple estate planning to trust decisions to items as complex as appellate court litigation.",
      "I am an attorney who favors a cooperative and respectful communication style with all parties. However, I am prepared to fight for my clients when that becomes necessary. I have protected my clients' rights and have successfully advocated all the way through favorable trial and hearing decisions, both locally and at the appellate level.",
      "I bring a practical, client-first approach to every matter: explain the process, define the next step, and move with purpose. I also care about education and access. I've delivered community presentations at local libraries on the probate process across Illinois. Be sure to check for my presentations at your local library!",
      "When I'm not working, you can usually find me painting, enjoying a good board game, or spending time with my loved ones!",
    ],
    education: [
      { school: 'Northern Illinois University College of Law', degrees: ['Doctor of Law (J.D.)'] },
    ],
    barAdmissions: ['Illinois'],
  },
];

const staffMembers: TeamMember[] = [
  {
    name: 'Gina Kondraros',
    title: 'Law Clerk',
    photo: '/attorneys/gina-kondraros.jpg',
    bio: [
      "Hi, I'm Gina Kondraros, a Law Clerk at Illinois Estate Law and currently a third-year law student at Loyola University Chicago School of Law. I was born and raised in the Chicagoland area and earned my undergraduate degree from Purdue University in Law & Society, with minors in English and Classical Studies.",
      'I am passionate about helping people navigate challenging moments with clarity and empathy. I believe in giving clients all of the necessary tools and information they need to make well-informed decisions for themselves and their families. I look forward to developing my knowledge of estate law, collaborating with our team, and building my career here.',
      "When I'm not studying or in the office, you can usually find me exploring coffee shops across the city, going on long walks, or spending time with my friends and family!",
    ],
    education: [
      { school: 'Loyola University Chicago School of Law', degrees: ['Juris Doctor Candidate, Third-Year Law Student'] },
      { school: 'Purdue University', degrees: ["Bachelor's Degree, Law & Society", 'Minors in English and Classical Studies'] },
    ],
  },
  {
    name: 'Brittany Hardy',
    title: 'Lead Paralegal',
    email: 'brittany@illinoisestatelaw.com',
    photo: 'https://i.imgur.com/X9nucbX.jpeg',
    photoPosition: '50% 30%',
    bio: [
      "Brittany Hardy is a paralegal at Illinois Estate Law, where she supports clients through the estate planning and probate process with care, precision, and a commitment to getting the details right. With more than seven years of legal experience spanning estate law, guardianship, family law, and real estate, Brittany brings both depth of knowledge and a steady hand to every matter she touches.",
      "Prior to joining Illinois Estate Law, Brittany built her career supporting attorneys across a range of practice areas, where she managed complex caseloads, developed internal systems, and trained incoming staff. She holds a paralegal certificate and is passionate about the operational side of legal practice — building workflows and processes that allow the firm to serve clients more efficiently and effectively.",
      "Outside of work, Brittany enjoys life at home with her two boys, Aiden and Liam, and their dog Rip. She is dedicated to making the legal process feel less overwhelming for clients navigating some of life's most significant transitions.",
    ],
  },
  {
    name: 'Jessica Sallows',
    title: 'Paralegal',
    email: 'jessica@illinoisestatelaw.com',
    photo: 'https://i.imgur.com/frsdrvF.jpeg',
    photoPosition: '50% 22%',
    bio: [
      "Having worked her way up within the firm, Jessica brings a well-rounded understanding of what it takes to deliver a supportive and efficient experience from start to finish. She works across all areas of Illinois Estate Law with a commitment to keeping matters running smoothly and ensuring every client feels informed and in capable hands throughout the process.",
      "She takes pride in the meaningful nature of her work — supporting people through some of life's most challenging times and helping them reach the best possible outcome is something she finds genuinely rewarding.",
      "When she isn't working, Jessica can usually be found planning her next adventure. Australia currently holds the top spot on her list of favourite destinations.",
    ],
  },
  {
    name: 'Maggie Patterson',
    title: 'Intake Specialist',
    email: 'maggie@illinoisestatelaw.com',
    photo: 'https://i.imgur.com/e8WsqQd.jpeg',
    photoPosition: '50% 8%',
    bio: [
      "Hi! I'm Maggie Patterson, Customer Service Specialist at Illinois Estate Law. I graduated from the University of Wisconsin–River Falls in 2016 with a degree in Communication Studies. Originally from the Chanhassen/Minnetonka area in Minnesota (and a proud Packers fan), I spent the last seven years in the health and wellness industry before transitioning into estate law.",
      "I recently moved to Northern Michigan with my partner, Kyle, and our black lab, Sam. We love fishing, spending time with friends and family, traveling, and enjoying the outdoors. I'm excited to bring my passion for helping people and building meaningful relationships to the Illinois Estate Law team and to start this new chapter in the Upper Peninsula.",
    ],
  },
];

function TeamCard({ member, onClick }: { member: TeamMember; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group text-left w-full rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200 cursor-pointer"
    >
      <div className="aspect-[3/4] overflow-hidden bg-slate-100 relative">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          style={{ objectPosition: member.photoPosition ?? '50% 20%' }}
        />
        <div className="absolute inset-0 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="bg-white text-slate-800 text-sm font-semibold px-4 py-2 rounded-full shadow-md">
            View Bio →
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-slate-800 text-lg leading-snug">{member.name}</h3>
        <p className="text-[#4A708B] text-sm font-semibold font-['Plus_Jakarta_Sans'] mt-0.5">{member.title}</p>
        {member.badge && (
          <span className="inline-block mt-2 text-xs px-2.5 py-0.5 rounded-full bg-[#4A708B]/10 text-[#4A708B] font-semibold">
            {member.badge}
          </span>
        )}
      </div>
    </button>
  );
}

function BulletItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2 text-slate-600 text-sm">
      <svg fill="none" height="8" width="8" xmlns="http://www.w3.org/2000/svg" className="mt-1.5 flex-shrink-0">
        <circle cx="4" cy="4" fill="#7E9CC0" r="4" />
      </svg>
      <span>{text}</span>
    </div>
  );
}

export function AboutContent() {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [close]);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  return (
    <main>
      {/* Hero */}
      <InnerPageHero title="Meet Our Team" subtitle="Dedicated professionals committed to making estate planning and probate approachable for every Illinois family." />

      {/* Attorneys */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#4A708B]/10 text-[#4A708B] text-sm font-semibold font-['Plus_Jakarta_Sans'] whitespace-nowrap">
                Attorneys
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {attorneys.map((member) => (
                <TeamCard key={member.name} member={member} onClick={() => setSelected(member)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#4A708B]/10 text-[#4A708B] text-sm font-semibold font-['Plus_Jakarta_Sans'] whitespace-nowrap">
                Our Staff
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {staffMembers.map((member) => (
                <TeamCard key={member.name} member={member} onClick={() => setSelected(member)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-[1140px] mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4 text-center">
              Meet Illinois Estate Law
            </h2>
            <div className="w-16 h-1 bg-[#7E9CC0] mb-8 mx-auto" />
            <p className="text-slate-600 text-lg text-center mb-12 max-w-3xl mx-auto">
              Watch this video to learn more about Illinois Estate Law and how we can help you with your estate planning needs.
            </p>
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-slate-100 rounded-xl overflow-hidden shadow-lg">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/mkZU_fciF9o"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex min-h-full items-center justify-center p-4 py-8">
          <div
            className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={close}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="p-6 lg:p-8">
              {/* Header: photo + name */}
              <div className="flex flex-col sm:flex-row gap-6 mb-6">
                <div className="w-full sm:w-36 flex-shrink-0">
                  <div className="rounded-xl overflow-hidden relative" style={{ aspectRatio: '3/4' }}>
                    <Image
                      src={selected.photo}
                      alt={selected.name}
                      fill
                      className="object-cover"
                      style={{ objectPosition: selected.photoPosition ?? '50% 20%' }}
                    />
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h2 className="text-2xl font-bold text-slate-800 mb-1">{selected.name}</h2>
                  <p className="text-[#4A708B] font-semibold font-['Plus_Jakarta_Sans'] mb-2">{selected.title}</p>
                  {selected.badge && (
                    <span className="inline-block text-xs px-2.5 py-0.5 rounded-full bg-[#4A708B]/10 text-[#4A708B] font-semibold mb-3">
                      {selected.badge}
                    </span>
                  )}
                  {selected.email && (
                    <a
                      href={`mailto:${selected.email}`}
                      className="flex items-center gap-1.5 text-slate-500 hover:text-[#4A708B] text-sm transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {selected.email}
                    </a>
                  )}
                </div>
              </div>

              {/* Bio */}
              <div className="w-12 h-0.5 bg-[#7E9CC0] mb-5" />
              <div className="space-y-4 text-slate-600 leading-relaxed mb-6">
                {selected.bio.map((para, i) => <p key={i}>{para}</p>)}
              </div>

              {/* Education */}
              {selected.education && (
                <div className="border-t border-slate-100 pt-5 mb-5">
                  <h3 className="text-base font-bold text-slate-800 mb-3">Education</h3>
                  <div className="space-y-3">
                    {selected.education.map((edu, i) => (
                      <div key={i}>
                        <p className="font-semibold text-slate-700 text-sm mb-1">{edu.school}</p>
                        {edu.degrees.map((d, j) => <BulletItem key={j} text={d} />)}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bar Admissions */}
              {selected.barAdmissions && (
                <div className="border-t border-slate-100 pt-5 mb-5">
                  <h3 className="text-base font-bold text-slate-800 mb-3">Bar Admission</h3>
                  {selected.barAdmissions.map((bar, i) => <BulletItem key={i} text={bar} />)}
                </div>
              )}

              {/* Memberships */}
              {selected.memberships && (
                <div className="border-t border-slate-100 pt-5">
                  <h3 className="text-base font-bold text-slate-800 mb-3">Professional Memberships</h3>
                  <div className="space-y-1">
                    {selected.memberships.map((m, i) => <BulletItem key={i} text={m} />)}
                  </div>
                </div>
              )}
            </div>
          </div>
          </div>
        </div>
      )}
    </main>
  );
}

