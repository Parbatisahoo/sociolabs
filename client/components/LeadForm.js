'use client';
import { useState } from 'react';

const services = [
  'AI Search Engine Optimization', 'Digital Marketing', 'Pay Per Click (PPC)',
  'Search Engine Optimization', 'Social Media Marketing',
  'Website Development', 'Shopify Development',
];

export default function LeadForm({ region = 'india' }) {
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, region }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('done');
      window.dataLayer?.push({ event: 'lead_submit' }); // used later by Google Tag Manager
    } catch {
      setStatus('error');
    }
  }

  const input = 'w-full rounded border p-3';

  return (
    <form onSubmit={onSubmit} className="relative mx-auto grid max-w-xl gap-4">
      <input name="name" placeholder="Name" required className={input} />
      <input name="phone" placeholder="Phone Number" required className={input} />
      <input name="email" type="email" placeholder="Email Address" required className={input} />
      <input name="brand" placeholder="Brand Name" className={input} />
      <select name="service" required className={input} defaultValue="">
        <option value="" disabled>Select Service</option>
        {services.map((s) => <option key={s}>{s}</option>)}
      </select>
      <textarea name="message" placeholder="Message" rows={4} className={input} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
             className="absolute left-[-9999px]" />
      <button disabled={status === 'sending'}
              className="rounded bg-blue-600 p-3 text-white disabled:opacity-60">
        {status === 'sending' ? 'Sending...' : 'Submit Request'}
      </button>
      {status === 'done' && <p className="text-green-600">Thanks! We will contact you shortly.</p>}
      {status === 'error' && <p className="text-red-600">Something went wrong. Please try again.</p>}
    </form>
  );
}