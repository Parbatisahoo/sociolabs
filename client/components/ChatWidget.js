'use client';
import Link from 'next/link';
import { useState } from 'react';
import { site } from '@/lib/data';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const btn = 'rounded-full border px-3 py-1 text-sm hover:bg-gray-100';

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <div className="mb-3 w-80 rounded-xl bg-white p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold">Welcome to SocioLabs! How may I help you?</p>
            <button onClick={() => setOpen(false)} aria-label="Close">✕</button>
          </div>
          <div className="mb-4 flex flex-wrap gap-2">
            <Link href="/our-services/" className={btn}>Digital Marketing Services</Link>
            <Link href="/career/" className={btn}>Careers</Link>
            <Link href="/contact-us/" className={btn}>Contact Us</Link>
          </div>
          <p className="mb-2 text-sm font-semibold">Connect directly</p>
          {[
            ['HR Team', site.hrPhone, site.hrWa],
            ['Sales Team', site.salesPhone, site.salesWa],
          ].map(([label, phone, wa]) => (
            <div key={label} className="mb-2">
              <p className="text-xs text-gray-500">{label}</p>
              <div className="flex gap-2">
                <a href={`tel:${phone}`} className={btn}>Call</a>
                <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className={btn}>WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
      )}
      <button onClick={() => setOpen(!open)}
              className="ml-auto block rounded-full bg-blue-600 px-5 py-3 text-white shadow-lg">
        {open ? 'Close' : 'Chat with us'}
      </button>
    </div>
  );
}