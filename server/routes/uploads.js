import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { v2 as cloudinary } from 'cloudinary';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
router.use(requireAdmin);
router.use(rateLimit({ windowMs: 60 * 60 * 1000, limit: 100 }));

const FORMATS = 'jpg,jpeg,png,webp,gif,avif';

// POST /api/admin/uploads/sign
router.post('/sign', (req, res) => {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(500).json({ ok: false, message: 'Cloudinary is not set up on the server' });
  }

  const folder = process.env.CLOUDINARY_FOLDER || 'sociolabs';
  const timestamp = Math.round(Date.now() / 1000);

  // sign only what the browser is allowed to send
  const params = { timestamp, folder, allowed_formats: FORMATS };
  const signature = cloudinary.utils.api_sign_request(params, CLOUDINARY_API_SECRET);

  res.json({
    ok: true,
    signature,
    timestamp,
    folder,
    allowedFormats: FORMATS,
    apiKey: CLOUDINARY_API_KEY,
    cloudName: CLOUDINARY_CLOUD_NAME,
  });
});

export default router;