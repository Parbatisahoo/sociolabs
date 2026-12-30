import { notFound } from 'next/navigation';
import { services } from '@/lib/data';
import { getPost } from '@/lib/api';
import LeadForm from '@/components/LeadForm';
import PageHero from '@/components/PageHero';
import { CTA, Process } from '@/components/Sections';
import { IS_STAGING } from '@/lib/site';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://thesociolabs.com';

const prose =
  'space-y-4 leading-relaxed text-gray-700 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-ink [&_a]:text-brand-700 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_img]:rounded-2xl';

async function loadPage(slug) {
  const post = await getPost(slug);
  if (post) return post;
  const s = services.find((x) => x.slug === slug);
  if (!s) return null;
  return {
    title: s.title, slug: s.slug, types: ['service'], excerpt: s.text,
    image: s.image, content: '', faqs: [], schemaType: 'Service',
  };
}

const abs = (u) => (u && u.startsWith('/') ? `${SITE}${u}` : u || undefined);

function buildSchema(page, url) {
  const isService = page.types?.includes('service');
  const type = page.schemaType || (isService ? 'Service' : 'Article');
  const description = page.metaDescription || page.excerpt || undefined;
  const graph = [];

  if (type === 'Article') {
    graph.push({
      '@type': 'Article', headline: page.title, description,
      image: abs(page.ogImage || page.image),
      datePublished: page.publishedAt, dateModified: page.updatedAt || page.publishedAt,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'SocioLabs' },
      publisher: { '@type': 'Organization', name: 'SocioLabs' },
    });
  }
  if (type === 'Service') {
    graph.push({
      '@type': 'Service', name: page.title, serviceType: page.title, description, url,
      image: abs(page.ogImage || page.image),
      provider: { '@type': 'Organization', name: 'SocioLabs', url: SITE },
    });
  }
  if (type === 'WebPage') {
    graph.push({ '@type': 'WebPage', name: page.title, description, url });
  }
  if (page.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question', name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  const section = isService
    ? ['Services', '/our-services/']
    : page.types?.includes('case-study')
    ? ['Case Study', '/case-study/']
    : ['Blogs', '/blogs/'];
  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: section[0], item: `${SITE}${section[1]}` },
      { '@type': 'ListItem', position: 3, name: page.title, item: url },
    ],
  });

  return { '@context': 'https://schema.org', '@graph': graph };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = await loadPage(slug);
  if (!page) return {};

  const title = page.metaTitle || `${page.title} - SocioLabs`;
  const description = page.metaDescription || page.excerpt || undefined;
  const url = page.canonical || `${SITE}/${slug}/`;
  const image = page.ogImage || page.image || undefined;
  const isArticle = !page.types?.includes('service');

  return {
    title,
    description,
    alternates: IS_STAGING ? undefined : { canonical: url },
robots: { index: !IS_STAGING && !page.noindex, follow: !IS_STAGING && !page.nofollow },
    openGraph: {
      title, description, url, siteName: 'SocioLabs',
      type: isArticle ? 'article' : 'website',
      images: image ? [image] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : undefined },
  };
}

function FaqList({ faqs }) {
  if (!faqs?.length) return null;
  return (
    <div className="mt-12">
      <h2 className="mb-4 text-2xl font-extrabold text-ink">Frequently asked questions</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="group rounded-2xl border bg-white p-5 open:border-brand-500">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="text-2xl leading-none text-brand-600 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-gray-600">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = await loadPage(slug);
  if (!page) notFound();

  const url = page.canonical || `${SITE}/${slug}/`;
  const schema = buildSchema(page, url);
  const jsonLd = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );

  if (page.types?.includes('service')) {
    return (
      <>
        {jsonLd}
        <PageHero eyebrow="Service" title={page.title} text={page.excerpt} />
        <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {page.image && <img src={page.image} alt={page.title} className="mb-8 w-full rounded-3xl" />}
            {page.content ? (
              <div className={prose} dangerouslySetInnerHTML={{ __html: page.content }} />
            ) : (
              <p className="text-gray-600">Detailed content for this service is coming soon.</p>
            )}
            <FaqList faqs={page.faqs} />
          </div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm lg:sticky lg:top-24 sm:p-8">
            <h2 className="mb-6 text-2xl font-extrabold">Get a free consultation</h2>
            <LeadForm />
          </div>
        </section>
        <Process />
        <CTA />
      </>
    );
  }

  const date = new Date(page.publishedAt).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <>
      {jsonLd}
      <PageHero eyebrow={page.category} title={page.title} text={date} />
      <article className="mx-auto max-w-3xl px-4 py-16">
        {page.image && <img src={page.image} alt={page.title} className="mb-10 w-full rounded-3xl" />}
        <div className={prose} dangerouslySetInnerHTML={{ __html: page.content }} />
        <FaqList faqs={page.faqs} />
      </article>
      <CTA />
    </>
  );
}