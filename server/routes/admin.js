import { Router } from 'express';
import { createHash, timingSafeEqual } from 'node:crypto';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { z } from 'zod';
import Lead from '../models/Lead.js';
import Post from '../models/Post.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });

const hash = (v) => createHash('sha256').update(v).digest();
const same = (a, b) => timingSafeEqual(hash(a), hash(b));

router.post('/login', loginLimiter, (req, res) => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !JWT_SECRET) {
    return res.status(500).json({ ok: false, message: 'Admin is not set up' });
  }
  const { email, password } = req.body ?? {};
  if (!same(String(email), ADMIN_EMAIL) || !same(String(password), ADMIN_PASSWORD)) {
    return res.status(401).json({ ok: false, message: 'Wrong email or password' });
  }
  const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ ok: true, token });
});

// Everything below needs a login
router.use(requireAdmin);

router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(404).json({ ok: false });
  next();
});

router.get('/leads', async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 }).lean();
  res.json({ ok: true, leads });
});

router.patch('/leads/:id', async (req, res) => {
  const status = z.enum(['new', 'contacted', 'closed']).safeParse(req.body?.status);
  if (!status.success) return res.status(400).json({ ok: false });
  await Lead.findByIdAndUpdate(req.params.id, { status: status.data });
  res.json({ ok: true });
});

const postSchema = z.object({
  title: z.string().min(3),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  types: z.array(z.enum(['blog', 'case-study'])).min(1),
  category: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  image: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  status: z.enum(['draft', 'published']).optional(),
});

router.get('/posts', async (req, res) => {
  const posts = await Post.find().sort({ publishedAt: -1 }).lean();
  res.json({ ok: true, posts });
});

router.post('/posts', async (req, res) => {
  const parsed = postSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, errors: parsed.error.issues });
  if (await Post.exists({ slug: parsed.data.slug })) {
    return res.status(409).json({ ok: false, message: 'Slug already used' });
  }
  const post = await Post.create(parsed.data);
  res.status(201).json({ ok: true, post });
});

router.put('/posts/:id', async (req, res) => {
  const parsed = postSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, errors: parsed.error.issues });
  const post = await Post.findByIdAndUpdate(req.params.id, parsed.data, { returnDocument: 'after' });
  if (!post) return res.status(404).json({ ok: false });
  res.json({ ok: true, post });
});

router.delete('/posts/:id', async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;