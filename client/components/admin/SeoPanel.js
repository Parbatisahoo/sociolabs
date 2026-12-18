'use client';
import { useMemo, useState } from 'react';
import { analyzeSeo } from '@/lib/seoAnalyzer';
import ImageField from '@/components/admin/ImageField';

const field = 'w-full rounded-lg border p-2 text-sm';
const ICON = { pass: '✔', warn: '▲', fail: '✖' };
const COLOR = { pass: 'text-green-600', warn: 'text-amber-600', fail: 'text-red-600' };
const GROUPS = ['Basic SEO', 'Title & description', 'Content', 'Links & media'];

function Counter({ value = '', min, max }) {
  const n = value.length;
  const ok = n >= min && n <= max;
  return <span className={`text-xs ${ok ? 'text-green-600' : 'text-amber-600'}`}>{n} / {max}</span>;
}

export default function SeoPanel({ form, set }) {
  const [tab, setTab] = useState('general');
  const { score, checks } = useMemo(() => analyzeSeo(form), [form]);

  const badge = score >= 80 ? 'bg-green-600' : score >= 50 ? 'bg-amber-500' : 'bg-red-600';
  const previewTitle = (form.metaTitle || form.title || 'Page title').slice(0, 60);
  const previewDesc = (form.metaDescription || form.excerpt || '').slice(0, 160);

  const tabButton = (id, label) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`rounded-full px-4 py-1.5 text-sm ${tab === id ? 'bg-brand-600 text-white' : 'border hover:bg-brand-50'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="rounded-2xl border bg-white">
      <div className="flex items-center gap-4 border-b p-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-extrabold text-white ${badge}`}>
          {score}
        </div>
        <div>
          <h2 className="font-bold">SEO</h2>
          <p className="text-xs text-gray-500">A checklist to guide you. It can&apos;t guarantee rankings.</p>
        </div>
        <div className="ml-auto flex gap-2">
          {tabButton('general', 'General')}
          {tabButton('advanced', 'Advanced')}
          {tabButton('social', 'Schema & social')}
        </div>
      </div>

      <div className="space-y-5 p-4">
        {tab === 'general' && (
          <>
            <div className="rounded-xl border p-4">
              <p className="text-xs text-gray-500">thesociolabs.com › {form.slug || 'your-page'}</p>
              <p className="text-lg text-[#1a0dab]">{previewTitle}</p>
              <p className="text-sm text-gray-600">{previewDesc || 'Add a meta description to control this text.'}</p>
            </div>

            <label className="block text-sm font-semibold">
              Focus keyword
              <input className={field} value={form.focusKeyword} onChange={(e) => set('focusKeyword', e.target.value)} />
            </label>

            <label className="block text-sm font-semibold">
              <span className="flex justify-between">SEO title <Counter value={form.metaTitle} min={30} max={60} /></span>
              <input className={field} value={form.metaTitle} placeholder={form.title}
                     onChange={(e) => set('metaTitle', e.target.value)} />
            </label>

            <label className="block text-sm font-semibold">
              <span className="flex justify-between">Meta description <Counter value={form.metaDescription} min={120} max={160} /></span>
              <textarea className={field} rows={3} value={form.metaDescription}
                        onChange={(e) => set('metaDescription', e.target.value)} />
            </label>

            {GROUPS.map((g) => (
              <div key={g}>
                <h3 className="mb-2 text-sm font-bold">{g}</h3>
                <ul className="space-y-1.5">
                  {checks.filter((c) => c.group === g).map((c) => (
                    <li key={c.label} className="text-sm">
                      <span className={`mr-2 font-bold ${COLOR[c.status]}`}>{ICON[c.status]}</span>
                      {c.label}
                      {c.status !== 'pass' && c.hint && <span className="block pl-6 text-xs text-gray-500">{c.hint}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}

        {tab === 'advanced' && (
          <>
            <label className="block text-sm font-semibold">
              Canonical URL (leave empty to use the page&apos;s own address)
              <input className={field} placeholder="https://thesociolabs.com/..." value={form.canonical}
                     onChange={(e) => set('canonical', e.target.value)} />
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.noindex} onChange={(e) => set('noindex', e.target.checked)} />
              Hide this page from search engines (noindex). It is also left out of the sitemap.
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.nofollow} onChange={(e) => set('nofollow', e.target.checked)} />
              Tell search engines not to follow links on this page (nofollow)
            </label>
          </>
        )}

        {tab === 'social' && (
          <>
            <label className="block text-sm font-semibold">
              Schema type
              <select className={field} value={form.schemaType} onChange={(e) => set('schemaType', e.target.value)}>
                <option value="Article">Article (blog posts, case studies)</option>
                <option value="Service">Service (service pages)</option>
                <option value="WebPage">Web page</option>
                <option value="None">None</option>
              </select>
            </label>
            <p className="text-xs text-gray-500">
              FAQ schema is added automatically when you fill in the FAQ box, and breadcrumb schema is always added.
            </p>
            <div className="text-sm font-semibold">
              Social share image (leave empty to use the featured image)
              <div className="mt-1 font-normal">
                <ImageField value={form.ogImage} onChange={(v) => set('ogImage', v)} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}