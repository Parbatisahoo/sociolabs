import Link from 'next/link';
import { site, services, locations } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <img src={site.logo} alt="SocioLabs" className="mb-4 h-10 w-auto rounded bg-white p-1" />
          <p className="text-sm">
            We are a dedicated workaholic group who love the digital world. We craft fresh digital
            makeovers for your business.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.label}</a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[['About Us', '/about-us/'], ['Case Study', '/case-study/'], ['Blogs', '/blogs/'],
              ['Contact Us', '/contact-us/'], ['Privacy Policy', '/privacy-policy/']].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Services</h3>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/${s.slug}/`} className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Our Location</h3>
          <ul className="space-y-2 text-sm">
            {locations.map((l) => (
              <li key={l.name} className="flex items-center gap-2">
                <img src={l.img} alt="" className="h-5 w-5" /> {l.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-gray-800 py-4 text-center text-xs">
        © {new Date().getFullYear()} SocioLabs. All rights reserved.
      </p>
    </footer>
  );
}