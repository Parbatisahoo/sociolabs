import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    types: { type: [String], enum: ['blog', 'case-study', 'service'], default: ['blog'] },
    category: { type: String, default: 'SEO' },
    excerpt: { type: String, default: '' },
    content: { type: String, default: '' },
    image: { type: String, default: '' },
    order: { type: Number, default: 0 },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    publishedAt: { type: Date, default: Date.now },

    // SEO
    focusKeyword: { type: String, default: '' },
    metaTitle: String,
    metaDescription: String,
    canonical: { type: String, default: '' },
    ogImage: { type: String, default: '' },
    noindex: { type: Boolean, default: false },
    nofollow: { type: Boolean, default: false },
    schemaType: { type: String, enum: ['Article', 'Service', 'WebPage', 'None'], default: 'Article' },
    faqs: { type: [{ q: String, a: String, _id: false }], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);