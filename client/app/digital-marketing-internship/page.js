import PageHero from '@/components/PageHero';
import { site } from '@/lib/data';

export const metadata = { title: 'Digital Marketing Internship - SocioLabs' };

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