import { Router } from 'express';
import Post from '../models/Post.js';

const router = Router();
const TYPES = ['blog', 'case-study', 'service'];

// GET /api/posts?type=blog&limit=3
router.get('/', async (req, res, next) => {
  try {
    const { type, category } = req.query;
    const limit = Math.min(parseInt(req.query.limit) || 50, 50);

    if (type && !TYPES.includes(type)) return res.status(400).json({ ok: false });

    const query = { status: 'published' };
    if (type) query.types = type;
    if (category) query.category = String(category);

    const posts = await Post.find(query)
      .select('-content -__v')
      .sort({ order: 1, publishedAt: -1 })
      .limit(limit)
      .lean();

    res.json({ ok: true, posts });
  } catch (err) {
    next(err);
  }
});

// GET /api/posts/_sitemap  (every published, indexable page)
router.get('/_sitemap', async (req, res, next) => {
  try {
    const items = await Post.find({ status: 'published', noindex: { $ne: true } })
      .select('slug updatedAt publishedAt -_id')
      .lean();
    res.json({ ok: true, items });
  } catch (err) {
    next(err);
  }
});

// GET /api/posts/some-slug
router.get('/:slug', async (req, res, next) => {
  try {
    const post = await Post.findOne({ slug: String(req.params.slug), status: 'published' })
      .select('-__v')
      .lean();
    if (!post) return res.status(404).json({ ok: false });
    res.json({ ok: true, post });
  } catch (err) {
    next(err);
  }
});

export default router;