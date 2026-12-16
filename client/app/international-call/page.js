import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';

export const metadata = { title: 'International Enquiries - SocioLabs' };

export default function ContactInternational() {
  return (
    <>
      <PageHero eyebrow="Contact" title="International Enquiries" text="Serving UAE, USA, Canada, Australia, Singapore and beyond." />
      <ContactSection region="international" />
    </>
  );
}