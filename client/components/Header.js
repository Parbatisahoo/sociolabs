'use client';
import Link from 'next/link';
import { useState } from 'react';
import { nav, services, site } from '@/lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/"><img src={site.logo} alt="SocioLabs" className="h-10 w-auto" /></Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link href={item.href} className="py-5 hover:text-blue-600">{item.label} ▾</Link>
                <div className="invisible absolute left-0 top-full w-80 rounded-lg bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                  {services.map((s) => (
                    <Link key={s.slug} href={`/${s.slug}/`} className="block rounded px-3 py-2 hover:bg-gray-100">
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href} className="hover:text-blue-600">{item.label}</Link>
            )
          )}
          <a href={`tel:${site.salesPhone}`} className="rounded-full bg-blue-600 px-5 py-2 text-white">
            Let&apos;s Connect
          </a>
        </nav>

        <button className="text-2xl lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <nav className="space-y-1 border-t px-4 py-3 lg:hidden">
          {nav.map((item) => (
            <div key={item.label}>
              <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 font-medium">{item.label}</Link>
              {item.children &&
                services.map((s) => (
                  <Link key={s.slug} href={`/${s.slug}/`} onClick={() => setOpen(false)} className="block py-1 pl-4 text-sm text-gray-600">
                    {s.title}
                  </Link>
                ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}