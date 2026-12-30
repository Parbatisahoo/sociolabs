import { getPosts } from '@/lib/api';
import { badges } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import {
  Hero, Intro, BookAppointment, Edge, Services, TestimonialsSection,
  Process, PostSection, Industries, CTA, FAQ,
} from '@/components/Sections';
import StoriesMarquee from '@/components/StoriesMarquee';

export const metadata = pageMeta(
  '',
  'AI-First Digital Marketing Agency | SocioLabs',
  'SocioLabs is an AI-first digital marketing agency helping brands grow with SEO, PPC, social media, Shopify and web design. Book a consultation.'
);

export default async function Home() {
  const [cases, blogs] = await Promise.all([getPosts('case-study', 3), getPosts('blog', 3)]);

  return (
    <>
      <Hero />
      <Intro />
      <BookAppointment />
      <Edge />
      <StoriesMarquee fallback={badges} />
      <Services />
      <TestimonialsSection />
      <Process />
      <PostSection eyebrow="Client" title="Case Study" posts={cases} href="/case-study/" />
      <Industries />
      <CTA />
      <PostSection eyebrow="Blogs" title="Our Latest Blogs" posts={blogs} href="/blogs/" />
      <FAQ />
      <CTA title="Are you interested in a quoted project?" button="Book a Call" />
    </>
  );
}