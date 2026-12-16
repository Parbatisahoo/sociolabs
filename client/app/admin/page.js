'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAdmin } from '@/components/admin/AdminShell';

export default function Dashboard() {
  const { api } = useAdmin();
  const [leads, setLeads] = useState([]);
  const [content, setContent] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api('/leads'), api('/content')])
      .then(([l, c]) => {
        setLeads(l.leads);
        setContent(c.posts);
      })
      .catch((e) => setError(e.message));
  }, [api]);

  const published = (t) => content.filter((p) => p.status === 'published' && p.types?.includes(t)).length;
  const cards = [
    ['New leads', leads.filter((l) => l.status === 'new').length, '/admin/leads/'],
    ['Total leads', leads.length, '/admin/leads/'],
    ['Published services', published('service'), '/admin/services/'],
    ['Published posts', published('blog'), '/admin/blogs/'],
    ['Published case studies', published('case-study'), '/admin/case-studies/'],
    ['Drafts', content.filter((p) => p.status === 'draft').length, '/admin/blogs/'],
  ];

  return (
    <>
      <h1 className="mb-6 text-2xl font-extrabold">Dashboard</h1>
      {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(([label, value, href]) => (
          <Link key={label} href={href} className="rounded-2xl border bg-white p-5 hover:shadow-md">
            <p className="text-3xl font-extrabold text-brand-700">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </Link>
        ))}
      </div>

      <h2 className="mb-3 text-lg font-bold">Latest leads</h2>
      <div className="overflow-hidden rounded-2xl border bg-white">
        {leads.length === 0 && <p className="p-5 text-gray-500">No leads yet.</p>}
        {leads.slice(0, 5).map((l) => (
          <div key={l._id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b p-4 last:border-b-0">
            <p className="font-semibold">{l.name}</p>
            <p className="text-sm text-gray-500">{l.service}</p>
            <p className="text-sm text-gray-500">{l.phone}</p>
            <span className="ml-auto rounded-full bg-brand-50 px-3 py-1 text-xs text-brand-700">{l.status}</span>
          </div>
        ))}
      </div>
    </>
  );
}