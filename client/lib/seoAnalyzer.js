const clean = (s = '') => s.replace(/\s+/g, ' ').trim();
const lower = (s = '') => s.toLowerCase();

function parse(html = '') {
  if (typeof DOMParser === 'undefined') {
    return { text: clean(html.replace(/<[^>]*>/g, ' ')), headings: [], images: [], links: [] };
  }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return {
    text: clean(doc.body.textContent || ''),
    headings: [...doc.querySelectorAll('h2, h3, h4')].map((h) => clean(h.textContent)),
    images: [...doc.querySelectorAll('img')].map((i) => clean(i.getAttribute('alt') || '')),
    links: [...doc.querySelectorAll('a[href]')].map((a) => a.getAttribute('href') || ''),
  };
}

const isInternal = (h) => h.startsWith('/') || /thesociolabs\.com/i.test(h);
const isExternal = (h) => /^https?:\/\//i.test(h) && !/thesociolabs\.com/i.test(h);

export function analyzeSeo(f) {
  const kw = lower(clean(f.focusKeyword || ''));
  const seoTitle = clean(f.metaTitle || f.title || '');
  const desc = clean(f.metaDescription || '');
  const { text, headings, images, links } = parse(f.content || '');
  const words = text ? text.split(' ') : [];

  const checks = [];
  const add = (group, label, status, hint = '') => checks.push({ group, label, status, hint });
  const has = (s) => lower(s).includes(kw);

  // ---- Basic SEO
  if (!kw) {
    add('Basic SEO', 'Set a focus keyword', 'fail', 'Type the main phrase this page should rank for.');
  } else {
    add('Basic SEO', 'Focus keyword in the SEO title', has(seoTitle) ? 'pass' : 'fail',
      'Put the keyword in the title, ideally near the start.');
    add('Basic SEO', 'Focus keyword in the meta description', has(desc) ? 'pass' : 'fail',
      'Mention the keyword once in the description.');
    const kwSlug = kw.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    add('Basic SEO', 'Focus keyword in the URL', (f.slug || '').includes(kwSlug) ? 'pass' : 'fail',
      'Use the keyword in the slug, for example /ppc-services/.');
    const firstPart = words.slice(0, Math.max(50, Math.ceil(words.length * 0.1))).join(' ');
    add('Basic SEO', 'Focus keyword near the start of the content', has(firstPart) ? 'pass' : 'fail',
      'Use the keyword in the first paragraph.');
  }

  // ---- Title and description
  const tl = seoTitle.length;
  add('Title & description', `SEO title length (${tl} characters)`,
    tl >= 30 && tl <= 60 ? 'pass' : tl === 0 ? 'fail' : 'warn',
    'Aim for 30 to 60 characters so Google shows the whole title.');
  const dl = desc.length;
  add('Title & description', `Meta description length (${dl} characters)`,
    dl >= 120 && dl <= 160 ? 'pass' : dl === 0 ? 'fail' : 'warn',
    'Aim for 120 to 160 characters.');

  // ---- Content
  const wc = words.length;
  add('Content', `Content length (${wc} words)`, wc >= 600 ? 'pass' : wc >= 300 ? 'warn' : 'fail',
    'Pages of 600 words or more tend to cover a topic better.');
  add('Content', 'Subheadings (H2/H3) used', headings.length ? 'pass' : 'fail',
    'Break the content up with H2 and H3 headings.');
  if (kw) {
    const count = lower(text).split(kw).length - 1;
    const density = wc ? (count / wc) * 100 : 0;
    add('Content', `Keyword density (${density.toFixed(1)}%, used ${count} times)`,
      count === 0 ? 'fail' : density >= 0.5 && density <= 2.5 ? 'pass' : 'warn',
      'Aim for roughly 0.5% to 2.5%. Write naturally.');
    add('Content', 'Focus keyword in a subheading', headings.some(has) ? 'pass' : 'warn',
      'Use the keyword in at least one H2 or H3.');
  }

  // ---- Links and media
  add('Links & media', 'Has an image', images.length || f.image ? 'pass' : 'warn',
    'Add a featured image or an image in the content.');
  if (images.length) {
    add('Links & media', 'All content images have alt text', images.every(Boolean) ? 'pass' : 'fail',
      'Describe each image in its alt text.');
    if (kw) {
      add('Links & media', 'Focus keyword in an image alt text', images.some(has) ? 'pass' : 'warn',
        'Use the keyword in one image alt text where it fits.');
    }
  }
  add('Links & media', 'Has an internal link', links.some(isInternal) ? 'pass' : 'warn',
    'Link to another page on your site.');
  add('Links & media', 'Has an external link', links.some(isExternal) ? 'pass' : 'warn',
    'Link to a trustworthy outside source.');

  const points = { pass: 1, warn: 0.5, fail: 0 };
  const score = Math.round((checks.reduce((n, c) => n + points[c.status], 0) / checks.length) * 100);
  return { score, checks };
}