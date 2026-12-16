import { getPosts } from '@/lib/api';
import CaseStudyGrid from '@/components/CaseStudyGrid';
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Case Study - SocioLabs' };

export default async function CaseStudies() {
  const posts = await getPosts('case-study');
  return (
    <>
      <PageHero eyebrow="Client Outcomes" title="Case Studies" text="Real strategies. Measurable results." />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <CaseStudyGrid posts={posts} />
      </section>
    </>
  );
}