'use client';
import { useEffect, useRef, useState } from 'react';
import SeoPanel from '@/components/admin/SeoPanel';
import ImageField from '@/components/admin/ImageField';
import { useAdmin } from '@/components/admin/AdminShell';
import { uploadImage } from '@/lib/uploadImage';

const TITLES = { service: 'Services', blog: 'Blog posts', 'case-study': 'Case studies' };
const NEW_LABEL = { service: 'Add new service page', blog: 'Add new post', 'case-study': 'Add new case study' };
const LABEL = { service: 'Service', blog: 'Blog', 'case-study': 'Case study' };
const CATEGORIES = ['AI SEO', 'PPC', 'SEO', 'SMM', 'Website Design', 'Shopify Development'];

const EMPTY = {
  title: '', slug: '', types: ['blog'], category: '', excerpt: '', content: '', image: '',
  status: 'draft', order: 0, focusKeyword: '', metaTitle: '', metaDescription: '',
  canonical: '', ogImage: '', noindex: false, nofollow: false, schemaType: 'Article', faqs: [],
};

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const esc = (s) => s.replace(/"/g, '&quot;');

const hydrate = (p) => ({
  ...EMPTY,
  ...p,
  metaTitle: p.metaTitle || '',
  metaDescription: p.metaDescription || '',
  faqs: p.faqs || [],
  schemaType: p.schemaType || (p.types?.includes('service') ? 'Service' : 'Article'),
});

const input = 'w-full rounded-lg border p-2 text-sm';
const button = 'rounded-full bg-brand-600 px-4 py-2 text-sm text-white hover:bg-brand-700';

export default function ContentManager({ type }) {
  const { api } = useAdmin();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const contentRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    run(load);
  }, []);

  async function run(task) {
    setError('');
    setNotice('');
    try {
      await task();
    } catch (err) {
      setError(err.message);
    }
  }

  async function load() {
    try {
      setItems((await api('/content')).posts);
    } finally {
      setLoading(false);
    }
  }

  function create() {
    setForm({
      ...EMPTY,
      types: [type],
      category: type === 'service' ? 'Service' : '',
      schemaType: type === 'service' ? 'Service' : 'Article',
    });
    setSlugTouched(false);
    setError('');
    setNotice('');
  }

  function edit(id) {
    run(async () => {
      const { post } = await api(`/content/${id}`);
      setForm(hydrate(post));
      setSlugTouched(true);
    });
  }

  function save(e) {
    e.preventDefault();
    run(async () => {
      const { _id, createdAt, updatedAt, publishedAt, __v, ...data } = form;
      data.faqs = data.faqs.filter((f) => f.q.trim() && f.a.trim());
      const res = await api(_id ? `/content/${_id}` : '/content', _id ? 'PUT' : 'POST', data);
      setForm(hydrate(res.post));
      setSlugTouched(true);
      await load();
      setNotice('Saved ✔ (the live site updates within a minute)');
    });
  }

  function remove(item) {
    if (!confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    run(async () => {
      await api(`/content/${item._id}`, 'DELETE');
      await load();
    });
  }

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const toggleType = (t) =>
    set('types', form.types.includes(t) ? form.types.filter((x) => x !== t) : [...form.types, t]);

  function onTitle(value) {
    setForm((f) => ({
      ...f,
      title: value,
      slug: !f._id && !slugTouched ? slugify(value) : f.slug,
    }));
  }

  // small formatting toolbar for the content box
  function change(fn) {
    const el = contentRef.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    set('content', value.slice(0, s) + fn(value.slice(s, e)) + value.slice(e));
  }
  const tag = (name) => () => change((t) => `<${name}>${t || 'Text'}</${name}>`);
  const list = () =>
    change((t) => `<ul>\n${(t || 'Item').split('\n').map((l) => `  <li>${l}</li>`).join('\n')}\n</ul>`);
  const link = () => {
    const url = prompt('Link address (https://… or /page/)');
    if (url) change((t) => `<a href="${esc(url)}">${t || 'link text'}</a>`);
  };
  const image = () => {
    const src = prompt('Image address (https://… or /images/photo.jpg)');
    if (!src) return;
    const alt = prompt('Alt text (describe the image)') || '';
    change(() => `<img src="${esc(src)}" alt="${esc(alt)}" />`);
  };

  // upload a picture from the computer and insert it where the cursor is
  async function insertUpload(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const { url } = await uploadImage(file, api);
      const alt = prompt('Alt text (describe the image for SEO and accessibility)') || '';
      change(() => `<img src="${esc(url)}" alt="${esc(alt)}" />`);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  const banners = (
    <>
      {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {notice && <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{notice}</p>}
    </>
  );

  // ------------------------------------------------------------ LIST
  if (!form) {
    const shown = items.filter((i) => i.types?.includes(type));
    return (
      <>
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <h1 className="text-2xl font-extrabold">{TITLES[type]}</h1>
          <button className={button} onClick={create}>+ {NEW_LABEL[type]}</button>
        </div>
        {banners}
        <div className="overflow-hidden rounded-2xl border bg-white">
          {loading && <p className="p-6 text-gray-500">Loading…</p>}
          {!loading && shown.length === 0 && (
            <p className="p-6 text-gray-500">
              {type === 'service'
                ? 'No services yet. To import your 7 existing services, run "npm run seed:services" in the server folder, then reload.'
                : 'Nothing here yet.'}
            </p>
          )}
          {shown.map((p) => (
            <div key={p._id} className="flex items-center gap-4 border-b p-4 last:border-b-0">
              <div className="flex-1">
                <p className="font-bold">{p.title}</p>
                <p className="text-xs text-gray-500">
                  /{p.slug}/ · {p.types?.map((t) => LABEL[t]).join(', ')} · {p.status}
                </p>
              </div>
              {p.status === 'published' && (
                <a href={`/${p.slug}/`} target="_blank" rel="noopener noreferrer" className="text-sm underline">View</a>
              )}
              <button className="text-sm underline" onClick={() => edit(p._id)}>Edit</button>
              <button className="text-sm text-red-600 underline" onClick={() => remove(p)}>Delete</button>
            </div>
          ))}
        </div>
      </>
    );
  }

  // ---------------------------------------------------------- EDITOR
  return (
    <form onSubmit={save}>
      <div className="mb-4 flex items-center gap-3">
        <button type="button" className="text-sm underline" onClick={() => { setForm(null); run(load); }}>
          ← Back to {TITLES[type].toLowerCase()}
        </button>
        <h1 className="text-xl font-extrabold">{form._id ? 'Edit' : 'Add new'}</h1>
      </div>
      {banners}

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          <input
            className="w-full rounded-xl border p-3 text-xl font-bold"
            placeholder="Title"
            value={form.title}
            onChange={(e) => onTitle(e.target.value)}
            required
          />
          <label className="flex items-center gap-1 text-sm text-gray-600">
            thesociolabs.com/
            <input
              className="flex-1 rounded-lg border p-2"
              value={form.slug}
              onChange={(e) => { setSlugTouched(true); set('slug', e.target.value); }}
              required
            />
            /
          </label>

          <div className="rounded-2xl border bg-white p-4">
            <div className="mb-2 flex flex-wrap gap-2">
              {[['H2', tag('h2')], ['H3', tag('h3')], ['P', tag('p')], ['Bold', tag('strong')],
                ['Italic', tag('em')], ['List', list], ['Link', link], ['Image link', image],
                [uploading ? 'Uploading…' : 'Upload image', () => fileRef.current?.click()]].map(([label, fn]) => (
                <button key={label} type="button" onClick={fn} disabled={uploading}
                        className="rounded border px-3 py-1 text-xs hover:bg-brand-50 disabled:opacity-60">
                  {label}
                </button>
              ))}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
              className="hidden"
              onChange={insertUpload}
            />
            <textarea
              ref={contentRef}
              className="h-96 w-full rounded-lg border p-3 font-mono text-sm"
              placeholder="Write the page content here (HTML). Click where you want a picture, then use Upload image."
              value={form.content}
              onChange={(e) => set('content', e.target.value)}
            />
          </div>

          <div className="space-y-3 rounded-2xl border bg-white p-4">
            <h3 className="font-bold">FAQs (optional, adds FAQ schema)</h3>
            {form.faqs.map((f, i) => (
              <div key={i} className="space-y-2 rounded-xl border p-3">
                <input className={input} placeholder="Question" value={f.q}
                       onChange={(e) => set('faqs', form.faqs.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)))} />
                <textarea className={input} rows={2} placeholder="Answer" value={f.a}
                          onChange={(e) => set('faqs', form.faqs.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)))} />
                <button type="button" className="text-xs text-red-600 underline"
                        onClick={() => set('faqs', form.faqs.filter((_, j) => j !== i))}>
                  Remove
                </button>
              </div>
            ))}
            <button type="button" className="text-sm underline"
                    onClick={() => set('faqs', [...form.faqs, { q: '', a: '' }])}>
              + Add FAQ
            </button>
          </div>

          <SeoPanel form={form} set={set} />
        </div>

        <aside className="space-y-4">
          <div className="space-y-3 rounded-2xl border bg-white p-4">
            <h3 className="font-bold">Publish</h3>
            <select className={input} value={form.status} onChange={(e) => set('status', e.target.value)}>
              <option value="draft">Draft (hidden)</option>
              <option value="published">Published</option>
            </select>
            <label className="block text-sm">
              Order (smallest first)
              <input type="number" min="0" className={input} value={form.order}
                     onChange={(e) => set('order', e.target.value)} />
            </label>
            <button className={`${button} w-full`}>Save</button>
            {form._id && form.status === 'published' && (
              <a href={`/${form.slug}/`} target="_blank" rel="noopener noreferrer"
                 className="block text-center text-sm underline">View page</a>
            )}
          </div>

          <div className="space-y-2 rounded-2xl border bg-white p-4">
            <h3 className="font-bold">Page type</h3>
            {Object.entries(LABEL).map(([id, label]) => (
              <label key={id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.types.includes(id)} onChange={() => toggleType(id)} />
                {label}
              </label>
            ))}
            <label className="block text-sm">
              Category (case-study filter tabs)
              <input list="cats" className={input} value={form.category}
                     onChange={(e) => set('category', e.target.value)} />
              <datalist id="cats">
                {CATEGORIES.map((c) => <option key={c} value={c} />)}
              </datalist>
            </label>
          </div>

          <div className="space-y-2 rounded-2xl border bg-white p-4">
            <h3 className="font-bold">Featured image</h3>
            <ImageField value={form.image} onChange={(v) => set('image', v)} />
          </div>

          <div className="space-y-2 rounded-2xl border bg-white p-4">
            <h3 className="font-bold">Short summary</h3>
            <textarea className={input} rows={4} value={form.excerpt}
                      onChange={(e) => set('excerpt', e.target.value)} />
            <p className="text-xs text-gray-500">Shown on cards and under the page title.</p>
          </div>
        </aside>
      </div>
    </form>
  );
}