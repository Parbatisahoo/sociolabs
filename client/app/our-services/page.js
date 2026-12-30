import Link from 'next/link';
import { services } from '@/lib/data';
import PageHero from '@/components/PageHero';
import { CTA } from '@/components/Sections';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'our-services',
  'Digital Marketing Services | SocioLabs',
  'Explore SocioLabs services: SEO, PPC, generative engine optimization, social media marketing, website design and Shopify development.'
);

export default function OurServices() {
  return (
    <>
      <PageHero eyebrow="Services" title="Our Services" text="Everything your brand needs to grow online." />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/${s.slug}/`}
                  className="group overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <img src={s.image} alt={s.title} loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-6">
                <h2 className="text-xl font-bold group-hover:text-brand-700">{s.title}</h2>
                <p className="mt-2 text-sm text-gray-600">{s.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}