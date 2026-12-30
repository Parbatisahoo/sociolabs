import PageHero from '@/components/PageHero';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'privacy-policy',
  'Privacy Policy | SocioLabs',
  'Read the SocioLabs privacy policy to understand how information you share through our website and enquiry forms is collected and handled.'
);

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <section className="mx-auto max-w-3xl px-4 py-16 text-gray-600">
        <p>Paste your privacy policy text here.</p>
      </section>
    </>
  );
}