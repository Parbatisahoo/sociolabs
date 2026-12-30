import { getPosts } from '@/lib/api';
import PostCard from '@/components/PostCard';
import PageHero from '@/components/PageHero';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  'blogs',
  'SEO, PPC & Digital Marketing Blog | SocioLabs',
  'Practical ideas on SEO, PPC, social media and AI search from the SocioLabs team, to help your business attract better traffic and more leads.'
);

export default async function Blogs() {
  const posts = await getPosts('blog');
  return (
    <>
      <PageHero eyebrow="Blogs" title="Insights on SEO, PPC & Growth" text="Practical ideas from the Socio Labs team." />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}