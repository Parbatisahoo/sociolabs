import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'contact-us',
  'Contact Our Digital Marketing Team | SocioLabs',
  'Contact SocioLabs in India for SEO, PPC, social media and web development. Send an enquiry, call us or message our sales team on WhatsApp.'
);

export default function ContactIndia() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact Us" text="Enquiries from India" />
      <ContactSection region="india" />
    </>
  );
}