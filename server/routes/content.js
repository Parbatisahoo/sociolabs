import { Router } from 'express';
import mongoose from 'mongoose';
import sanitizeHtml from 'sanitize-html';
import { z } from 'zod';
import Post from '../models/Post.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
router.use(requireAdmin);

router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(404).json({ ok: false });
  next();
});

// slugs that already belong to built-in pages
const RESERVED = new Set([
  'admin', 'api', 'about-us', 'blogs', 'case-study', 'career', 'contact-us',
  'international-call', 'digital-marketing-internship', 'our-services', 'privacy-policy',
]);

const str = (max) => z.string().trim().max(max).optional().default('');

const schema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: z.string().trim().toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use small letters, numbers and hyphens only'),
  types: z.array(z.enum(['blog', 'case-study', 'service'])).min(1, 'Choose at least one type'),
  category: str(60),
  excerpt: str(400),
  content: z.string().max(200000).optional().default(''),
  image: str(500),
  status: z.enum(['draft', 'published']).default('draft'),
  order: z.coerce.number().int().min(0).max(999).default(0),
  focusKeyword: str(100),
  metaTitle: str(200),
  metaDescription: str(400),
  canonical: z.string().trim().max(500)
    .refine((v) => !v || /^https?:\/\//i.test(v), 'Canonical must start with http:// or https://')
    .optional().default(''),
  ogImage: str(500),
  noindex: z.boolean().default(false),
  nofollow: z.boolean().default(false),
  schemaType: z.enum(['Article', 'Service', 'WebPage', 'None']).default('Article'),
  faqs: z.array(z.object({
    q: z.string().trim().min(1).max(300),
    a: z.string().trim().min(1).max(2000),
  })).max(20).default([]),
});

const cleanHtml = (html) =>
  sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img'],
    allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, '*': ['id'] },
  });

async function slugProblem(slug, id) {
  if (RESERVED.has(slug)) return `"${slug}" is used by a built-in page. Choose another slug.`;
  const clash = await Post.exists({ slug, ...(id ? { _id: { $ne: id } } : {}) });
  return clash ? 'That slug is already used by another page.' : '';
}

router.get('/', async (req, res) => {
  const posts = await Post.find().select('-content -__v').sort({ updatedAt: -1 }).lean();
  res.json({ ok: true, posts });
});

router.get('/:id', async (req, res) => {
  const post = await Post.findById(req.params.id).select('-__v').lean();
  if (!post) return res.status(404).json({ ok: false });
  res.json({ ok: true, post });
});

router.post('/', async (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, errors: parsed.error.issues });
  const data = { ...parsed.data, content: cleanHtml(parsed.data.content) };

  const problem = await slugProblem(data.slug);
  if (problem) return res.status(409).json({ ok: false, message: problem });

  const post = await Post.create(data);
  res.status(201).json({ ok: true, post });
});

router.put('/:id', async (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, errors: parsed.error.issues });
  const data = { ...parsed.data, content: cleanHtml(parsed.data.content) };

  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ ok: false });

  const problem = await slugProblem(data.slug, post._id);
  if (problem) return res.status(409).json({ ok: false, message: problem });

  if (post.status === 'draft' && data.status === 'published') data.publishedAt = new Date();
  post.set(data);
  await post.save();
  res.json({ ok: true, post });
});

router.delete('/:id', async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;