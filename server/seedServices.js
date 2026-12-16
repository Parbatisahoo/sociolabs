import 'dotenv/config';
import mongoose from 'mongoose';
import Post from './models/Post.js';

const U = 'https://thesociolabs.com/wp-content/uploads/2025/12';

const services = [
  { slug: 'ppc-services-company-in-india', title: 'Pay Per Click (PPC)', image: `${U}/7-1.jpg`,
    excerpt: 'Precision-targeted ad campaigns that maximize ROI and drive high-quality conversions. Businesses using integrated strategies can see up to 3x higher returns than single-channel approaches.' },
  { slug: 'best-seo-company-in-india-to-improve-traffic-sales-leads', title: 'Search Engine Optimization (SEO)', image: `${U}/6-3.jpg`,
    excerpt: 'Boost visibility, attract quality traffic, and generate organic leads. Ranking on the first page is crucial, as most users never scroll past it.' },
  { slug: 'ai-seo-service-company', title: 'GEO (Generative Engine Optimization)', image: `${U}/5-1.jpg`,
    excerpt: 'AI-driven strategies to optimize content, improve search performance, and stay ahead of trends. Intelligent campaigns can enhance engagement by up to 50%.' },
  { slug: 'social-media-marketing-services-company-in-india', title: 'Social Media Marketing', image: `${U}/4-1.jpg`,
    excerpt: 'Engage audiences, foster loyalty, and strengthen brand presence across platforms. Brands active on social media generate twice the awareness compared to inactive ones.' },
  { slug: 'best-web-designing-development-company-in-india', title: 'Website Design & Development', image: `${U}/2-1.jpg`,
    excerpt: 'User-friendly, responsive websites designed to convert visitors into customers. Strong design ensures a memorable first impression and better retention.' },
  { slug: 'shopify-development-services-in-india', title: 'Shopify Development', image: `${U}/3-2.jpg`,
    excerpt: 'Tailored Shopify solutions for smooth, intuitive e-commerce journeys. Built to boost sales, drive loyalty, and elevate the customer experience.' },
  { slug: 'digital-marketing-agency-in-india', title: 'Digital Marketing', image: `${U}/7-1.jpg`,
    excerpt: 'Full-funnel digital marketing that combines SEO, paid media, social and content to grow traffic, leads and revenue.' },
];

await mongoose.connect(process.env.MONGO_URI);

let added = 0;
for (const [i, s] of services.entries()) {
  const r = await Post.updateOne(
    { slug: s.slug },
    {
      $setOnInsert: {
        ...s,
        types: ['service'],
        category: 'Service',
        content: '',
        status: 'published',
        order: i + 1,
        schemaType: 'Service',
        publishedAt: new Date(),
      },
    },
    { upsert: true }
  );
  if (r.upsertedCount) added++;
}

console.log(`Services imported: ${added} new, ${services.length - added} already existed`);
await mongoose.disconnect();