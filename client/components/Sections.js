import Link from 'next/link';
import {
  site, services, edge, processSteps, industries, faqs, testimonials,
} from '@/lib/data';
import PostCard from './PostCard';
import { SuccessStories, Testimonials } from './Sliders';

const wrap = 'mx-auto max-w-7xl px-4 sm:px-6';
const btnPrimary =
  'inline-flex items-center justify-center rounded-full bg-brand-600 px-7 py-3.5 font-medium text-white transition hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30';
const btnGhost =
  'inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 font-medium text-white transition hover:bg-white/10';
const btnOutline =
  'inline-flex items-center justify-center rounded-full border border-brand-600 px-7 py-3 font-medium text-brand-700 transition hover:bg-brand-50';

function Heading({ eyebrow, title, light = false }) {
  return (
    <div className="mb-12 text-center">
      {eyebrow && (
        <p
          className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
            light ? 'bg-white/10 text-brand-300' : 'bg-brand-50 text-brand-700'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl ${light ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
    </div>
  );
}

/* ---------------------------------------------------------------- HERO */
const marqueeItems = ['SEO', 'PPC', 'GEO', 'Social Media Marketing', 'Shopify Development', 'Website Design', 'Analytics'];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-brand-600/40 blur-[130px]" />
      <div className="pointer-events-none absolute -right-20 top-48 h-[320px] w-[420px] rounded-full bg-fuchsia-500/20 blur-[120px]" />

      <div className={`${wrap} relative grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28`}>
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-gray-800">
            <span className="text-amber-500">★</span> 4.7 reviewed on
            <img src={site.googleLogo} alt="Google" className="h-5 w-auto" />
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="mb-4 block text-sm font-semibold uppercase tracking-widest text-brand-300">
              Socio Labs | AI-First Digital Marketing Agency Serving Global Markets
            </span>
            Pioneering high-impact digital strategies with{' '}
            <span className="bg-gradient-to-r from-brand-400 via-fuchsia-400 to-brand-300 bg-clip-text text-transparent">
              proven ROI
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-white/70">
            We help brands grow through data-driven digital strategies that build trust and visibility.
            Socio Labs turns creativity into measurable ROAS and long-term brand strength.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href={`tel:${site.salesPhone}`} className={btnPrimary}>Book a Consultation</a>
            <Link href="/our-services/" className={btnGhost}>Our Solutions →</Link>
          </div>
        </div>

        {/* floating stat cards (decorative) */}
        <div className="relative mx-auto h-[400px] w-full max-w-md" aria-hidden="true">
          <div className="float-slow absolute left-0 top-8 w-[78%] rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <p className="text-xs uppercase tracking-widest text-brand-200">Ad spend managed</p>
            <p className="mt-2 text-4xl font-extrabold">USD 60M+</p>
            <p className="text-sm text-white/60">across Google &amp; Meta</p>
            <div className="mt-5 flex h-16 items-end gap-1.5">
              {[30, 45, 38, 60, 52, 75, 68, 90].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-fuchsia-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="float-slower absolute right-0 top-0 rounded-2xl bg-white px-5 py-4 text-ink shadow-xl">
            <p className="text-3xl font-extrabold text-brand-700">350+</p>
            <p className="text-xs text-gray-500">brands scaled</p>
          </div>

          <div className="float-slower absolute bottom-24 right-0 rounded-2xl border border-white/15 bg-ink/80 px-5 py-4 backdrop-blur">
            <p className="text-2xl font-extrabold text-emerald-400">↓ ~40%</p>
            <p className="text-xs text-white/60">cost per lead (client-reported)</p>
          </div>

          <div className="float-slow absolute bottom-0 left-6 rounded-2xl bg-gradient-to-r from-brand-600 to-fuchsia-500 px-5 py-4 shadow-xl shadow-brand-600/30">
            <p className="text-sm font-semibold">AI-first strategy</p>
            <p className="text-xs text-white/80">SEO · PPC · GEO · Social</p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/5 py-4">
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max gap-10 text-sm font-semibold uppercase tracking-widest text-white/60">
            {[...marqueeItems, ...marqueeItems].map((m, i) => (
              <span key={i} className="flex items-center gap-10">
                {m}
                <span className="text-brand-400">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- INTRO */
const stats = [
  ['7+', 'Years of experience'],
  ['350+', 'Client collaborations'],
  ['USD 60M', 'Ad spend managed'],
  ['4.7★', 'Google rating'],
];

export function Intro() {
  return (
    <section className="py-20">
      <div className={wrap}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([n, l]) => (
            <div key={l} className="rounded-2xl border bg-white p-6 text-center shadow-sm">
              <p className="bg-gradient-to-r from-brand-600 to-fuchsia-500 bg-clip-text text-4xl font-extrabold text-transparent">
                {n}
              </p>
              <p className="mt-1 text-sm text-gray-500">{l}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Socio Labs: Powering Global Digital Marketing through SEO, PPC, &amp; Analytics
          </h2>
          <div className="space-y-4 text-gray-600">
            <p>Socio Labs partners with marketing executives worldwide to deliver digital strategies that generate measurable business impact. With 7+ years of industry experience and 350+ successful client collaborations, we combine deep market intelligence, emerging digital trends, and innovative methodologies to strengthen brand visibility, engagement, and conversions.</p>
            <p>We have worked with clients across eCommerce, technology, healthcare, fintech, real estate, and professional services, across North America, Europe, the Middle East and APAC.</p>
            <p>By integrating advanced SEO, social media marketing, paid advertising, content strategy, and Shopify solutions, Socio Labs delivers scalable, ROI-focused initiatives that position brands for long-term success.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- BOOK APPOINTMENT */
export function BookAppointment() {
  return (
    <section className="pb-20">
      <div className={wrap}>
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-brand-100 bg-brand-50 px-8 py-10 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">Book an Appointment</h2>
            <p className="mt-1 text-gray-600">Pick a time that suits you and talk to our team about your goals.</p>
          </div>
          <a href={site.calendar} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
            Schedule a Call
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- EDGE */
const spans = [
  'md:col-span-4', 'md:col-span-2', 'md:col-span-2',
  'md:col-span-2', 'md:col-span-2', 'md:col-span-6',
];

export function Edge() {
  return (
    <section className="bg-gray-50 py-20">
      <div className={wrap}>
        <Heading eyebrow="Why Socio Labs" title="Our Edge in Digital Marketing" />
        <div className="grid gap-4 md:grid-cols-6">
          {edge.map((e, i) => {
            const first = i === 0;
            const last = i === edge.length - 1;
            const tone = first
              ? 'bg-gradient-to-br from-brand-600 to-fuchsia-600 text-white'
              : last
              ? 'bg-ink text-white'
              : 'border bg-white text-ink hover:-translate-y-1 hover:shadow-xl';
            return (
              <div key={e.title} className={`${spans[i]} rounded-3xl p-8 transition ${tone}`}>
                <div className="mb-5 inline-flex rounded-2xl bg-white p-2.5">
                  <img src={e.img} alt="" className="h-10 w-10" loading="lazy" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{e.title}</h3>
                <p className={first || last ? 'text-white/75' : 'text-gray-600'}>{e.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- STORIES */
export function Stories({ images }) {
  return (
    <section className="bg-ink py-20">
      <div className={wrap}>
        <Heading light eyebrow="Client Outcomes" title="Recent Success Stories" />
        <SuccessStories images={images} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ SERVICES */
export function Services() {
  const rows = services.slice(0, 6);
  return (
    <section className="py-20">
      <div className={wrap}>
        <Heading eyebrow="Services" title="Comprehensive Digital Marketing Solutions" />
        <div className="border-b">
          {rows.map((s, i) => (
            <Link
              key={s.slug}
              href={`/${s.slug}/`}
              className="group grid items-center gap-4 border-t px-2 py-7 transition hover:bg-brand-50 md:grid-cols-[70px_1fr_1.3fr_170px] md:px-6"
            >
              <span className="font-mono text-sm font-semibold text-brand-600">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-2xl font-extrabold transition group-hover:text-brand-700">
                {s.title}{' '}
                <span className="inline-block transition group-hover:translate-x-1">→</span>
              </h3>
              <p className="text-sm text-gray-600">{s.text}</p>
              <div className="hidden h-24 overflow-hidden rounded-2xl md:block">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-110 group-hover:grayscale-0"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- TESTIMONIALS */
export function TestimonialsSection() {
  return (
    <section className="bg-brand-50 py-20">
      <div className={wrap}>
        <Heading eyebrow="Reviews" title="Client Testimonials" />
        <Testimonials items={testimonials} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- PROCESS */
export function Process() {
  return (
    <section className="py-20">
      <div className={wrap}>
        <Heading eyebrow="Process" title="Our Process" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((p, i) => (
            <div
              key={p.title}
              className="relative overflow-hidden rounded-3xl border bg-white p-8 transition hover:border-brand-500 hover:shadow-xl"
            >
              <span className="absolute right-5 top-1 select-none text-8xl font-black text-brand-100">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="relative">
                <h3 className="mb-2 mt-10 text-lg font-bold">{p.title}</h3>
                <p className="text-gray-600">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- POST SECTION */
export function PostSection({ eyebrow, title, posts, href }) {
  return (
    <section className="bg-gray-50 py-20">
      <div className={wrap}>
        <Heading eyebrow={eyebrow} title={title} />
        {posts.length === 0 ? (
          <p className="text-center text-gray-500">Nothing published yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        )}
        {href && (
          <div className="mt-10 text-center">
            <Link href={href} className={btnOutline}>View All</Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- INDUSTRIES */
export function Industries() {
  return (
    <section className="py-20">
      <div className={wrap}>
        <Heading eyebrow="Industries" title="Industries We Serve" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <div
              key={i.title}
              className="flex gap-4 rounded-2xl border p-6 transition hover:border-brand-500 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50">
                <img src={i.img} alt="" className="h-8 w-8" loading="lazy" />
              </div>
              <div>
                <h3 className="mb-1 font-bold">{i.title}</h3>
                <p className="text-sm text-gray-600">{i.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ CTA */
export function CTA({ title = 'Be the Brand Others Aspire To.', button = 'Request a Strategy Call' }) {
  return (
    <section className="py-20">
      <div className={wrap}>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-center text-white">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-600/50 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-fuchsia-500/40 blur-[90px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Deploy Data-Driven Campaigns That Convert Attention into Market Leadership.
            </p>
            <a href={`tel:${site.salesPhone}`} className={`${btnPrimary} mt-8`}>{button}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */
export function FAQ() {
  return (
    <section className="pb-20">
      <div className={`${wrap} max-w-3xl`}>
        <Heading eyebrow="FAQs" title="Frequently Asked Questions" />
        <div className="space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border bg-white p-5 open:border-brand-500 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="text-2xl leading-none text-brand-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-gray-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}