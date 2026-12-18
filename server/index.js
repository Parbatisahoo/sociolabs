import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import leadRoutes from './routes/leads.js';
import postRoutes from './routes/posts.js';
import adminRoutes from './routes/admin.js';
import contentRoutes from './routes/content.js';
import uploadRoutes from './routes/uploads.js';
const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/leads', leadRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/content', contentRoutes);
app.use('/api/admin/uploads', uploadRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ ok: false, message: 'Server error' });
});

await connectDB();
app.listen(process.env.PORT, () =>
  console.log(`API running on http://localhost:${process.env.PORT}`)
);