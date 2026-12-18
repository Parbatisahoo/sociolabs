'use client';
import { useRef, useState } from 'react';
import { useAdmin } from '@/components/admin/AdminShell';
import { uploadImage } from '@/lib/uploadImage';

export default function ImageField({ value, onChange, placeholder = 'Paste a link, or upload below' }) {
  const { api } = useAdmin();
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const { url } = await uploadImage(file, api);
      onChange(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <input
        className="w-full rounded-lg border p-2 text-sm"
        placeholder={placeholder}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      />
      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
        className="hidden"
        onChange={pick}
      />
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => fileRef.current?.click()}
          className="rounded-full bg-brand-600 px-4 py-2 text-sm text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {busy ? 'Uploading…' : 'Upload from computer'}
        </button>
        {value && (
          <button type="button" className="text-sm text-red-600 underline" onClick={() => onChange('')}>
            Remove
          </button>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {value && <img src={value} alt="" className="w-full rounded-lg" />}
    </div>
  );
}