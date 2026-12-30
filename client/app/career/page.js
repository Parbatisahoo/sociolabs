import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'career',
  'Digital Marketing Careers | SocioLabs',
  'Build your digital marketing career with SocioLabs. Reach our HR team by phone or WhatsApp to ask about open roles and internship options.'
);

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build your career with Socio Labs" text="Add your culture text and open roles here." />
      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border bg-brand-50 p-8">
            <h2 className="text-xl font-bold">Apply for a role</h2>
            <p className="mt-2 text-gray-600">Reach our HR team directly.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={`tel:${site.hrPhone}`} className="rounded-full bg-brand-600 px-5 py-2 text-white">Call HR</a>
              <a href={`https://wa.me/${site.hrWa}`} target="_blank" rel="noopener noreferrer"
                 className="rounded-full border border-brand-600 px-5 py-2 text-brand-700">WhatsApp HR</a>
            </div>
          </div>
          <div className="rounded-3xl border p-8">
            <h2 className="text-xl font-bold">Internship</h2>
            <p className="mt-2 text-gray-600">Start your digital marketing journey with us.</p>
            <Link href="/digital-marketing-internship/"
                  className="mt-5 inline-block rounded-full border border-brand-600 px-5 py-2 text-brand-700">
              Learn more →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}