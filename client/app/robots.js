import { SITE_URL, IS_STAGING } from '@/lib/site';

export default function robots() {
  const rules = [{ userAgent: '*', allow: '/', disallow: ['/admin/'] }];

  // staging: stay crawlable so the noindex tag is seen, and advertise no sitemap
  if (IS_STAGING) return { rules };

  return { rules, sitemap: `${SITE_URL}/sitemap.xml` };
}