import PageHero from '@/components/PageHero';
import { site } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'digital-marketing-internship',
  'Digital Marketing Internship | SocioLabs',
  'Learn about the digital marketing internship at SocioLabs and apply through WhatsApp. Start building practical experience with our team.'
);

export default function Internship() {
  return (
    <>
      <PageHero eyebrow="Internship" title="Digital Marketing Internship" text="Add the duration, eligibility and what interns learn here." />
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <a href={`https://wa.me/${site.hrWa}`} target="_blank" rel="noopener noreferrer"
           className="inline-flex rounded-full bg-brand-600 px-8 py-3.5 font-medium text-white hover:bg-brand-700">
          Apply on WhatsApp
        </a>
      </section>
    </>
  );
}