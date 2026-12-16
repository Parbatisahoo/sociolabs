'use client';
import { useState } from 'react';
import PostCard from './PostCard';

const tabs = ['All', 'AI SEO', 'PPC', 'SEO', 'SMM', 'Website Design', 'Shopify Development'];

export default function CaseStudyGrid({ posts }) {
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setActive(t)}
                  className={`rounded-full border px-4 py-1.5 text-sm ${
                    active === t ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'
                  }`}>
            {t}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="text-gray-500">No case studies in this category yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {shown.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      )}
    </>
  );
}
