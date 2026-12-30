import PageHero from '@/components/PageHero';
import { Process, Industries, CTA } from '@/components/Sections';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'about-us',
  'About Our Digital Marketing Agency | SocioLabs',
  'Meet SocioLabs, a digital marketing agency with 7+ years of experience and 350+ client collaborations across global markets and many industries.'
);

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="About Socio Labs" text="An AI-first digital marketing agency serving global markets." />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-16 text-gray-600">
        <p>Socio Labs partners with marketing executives worldwide to deliver digital strategies that generate measurable business impact. With 7+ years of industry experience and 350+ successful client collaborations, we combine deep market intelligence, emerging digital trends, and innovative methodologies.</p>
        <p>Paste the rest of your About Us content here.</p>
      </section>
      <Process />
      <Industries />
      <CTA />
    </>
  );
}