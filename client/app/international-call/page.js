import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'international-call',
  'International Marketing Enquiries | SocioLabs',
  'Based outside India? Contact SocioLabs about SEO, paid ads, social media and web projects for the UAE, USA, Canada, Australia and Singapore.'
);

export default function ContactInternational() {
  return (
    <>
      <PageHero eyebrow="Contact" title="International Enquiries" text="Serving UAE, USA, Canada, Australia, Singapore and beyond." />
      <ContactSection region="international" />
    </>
  );
}