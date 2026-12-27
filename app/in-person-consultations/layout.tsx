import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'In-Person Meetings for Current Clients',
  description: 'Current clients of Illinois Estate Law can meet with us in person, by appointment, at locations across Illinois. New clients start with a virtual consultation. Call (312) 373-0731.',
  alternates: {
    canonical: 'https://www.illinoisestatelaw.com/in-person-consultations/',
  },
};

export default function InPersonConsultationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
