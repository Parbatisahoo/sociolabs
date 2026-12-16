import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import Lead from '../models/Lead.js';

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });

const leadSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().min(7).max(20),
  email: z.string().email(),
  brand: z.string().max(100).optional().default(''),
  service: z.string().min(2).max(80),
  message: z.string().max(1000).optional().default(''),
  region: z.enum(['india', 'international']).optional().default('india'),
  website: z.string().optional(), // hidden field to catch bots
});

router.post('/', limiter, async (req, res, next) => {
  try {
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ ok: false, errors: parsed.error.issues });

    const { website, ...data } = parsed.data;
    if (website) return res.json({ ok: true }); // bot: save nothing

    await Lead.create({ ...data, ip: req.ip });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;