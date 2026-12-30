import { SITE_URL, IS_STAGING } from '@/lib/site';

export function pageMeta(path, title, description) {
  const url = path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`;

  return {
    title,
    description,
    alternates: IS_STAGING ? undefined : { canonical: url },
    openGraph: { title, description, url, siteName: 'SocioLabs', locale: 'en_IN', type: 'website' },
    twitter: { card: 'summary', title, description },
  };
}