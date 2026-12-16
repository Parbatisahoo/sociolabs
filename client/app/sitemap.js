import { services } from '@/lib/data';
import { getSitemapItems } from '@/lib/api';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://thesociolabs.com';

const staticPaths = [
  '', 'about-us', 'our-services', 'blogs', 'case-study', 'career',
  'contact-us', 'international-call', 'digital-marketing-internship', 'privacy-policy',
];

const url = (slug) => (slug ? `${SITE}/${slug}/` : `${SITE}/`);

export default async function sitemap() {
  const items = await getSitemapItems();
  const inDb = new Set(items.map((i) => i.slug));

  return [
    ...staticPaths.map((p) => ({ url: url(p), priority: p === '' ? 1 : 0.7 })),
    ...services.filter((s) => !inDb.has(s.slug)).map((s) => ({ url: url(s.slug), priority: 0.8 })),
    ...items.map((i) => ({ url: url(i.slug), lastModified: i.updatedAt || i.publishedAt })),
  ];
}