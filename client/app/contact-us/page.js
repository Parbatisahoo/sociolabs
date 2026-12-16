import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';

export const metadata = { title: 'Contact Us - SocioLabs' };

export default function ContactIndia() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact Us" text="Enquiries from India" />
      <ContactSection region="india" />
    </>
  );
}