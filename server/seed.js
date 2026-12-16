import 'dotenv/config';
import mongoose from 'mongoose';
import Post from './models/Post.js';
import posts from './data/posts.js';

await mongoose.connect(process.env.MONGO_URI);

for (const p of posts) {
  await Post.findOneAndUpdate(
    { slug: p.slug },
    { $setOnInsert: { ...p, status: 'published' } },
    { upsert: true }
  );
}

console.log(`Seed finished: ${posts.length} posts checked`);
await mongoose.disconnect();