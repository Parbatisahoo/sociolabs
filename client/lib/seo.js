import { SITE_URL, IS_STAGING } from '@/lib/site';

// Paste a 1200x630 image link here (you can upload it to Cloudinary)
const SHARE_IMAGE = '';

export function pageMeta(path, title, description) {
  const url = path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`;
  const images = SHARE_IMAGE ? [SHARE_IMAGE] : undefined;

  return {
    title,
    description,
    alternates: IS_STAGING ? undefined : { canonical: url },
    openGraph: { title, description, url, siteName: 'SocioLabs', locale: 'en_IN', type: 'website', images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  };
}