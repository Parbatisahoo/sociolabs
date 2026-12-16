import PageHero from '@/components/PageHero';

export const metadata = { title: 'Privacy Policy - SocioLabs' };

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