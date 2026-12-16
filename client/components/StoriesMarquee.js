import Link from 'next/link';
import { storyImages } from '@/lib/data';

function Row({ list, direction }) {
  // repeat the list so the strip is always wider than the screen, then double it for a seamless loop
  const reps = Math.max(1, Math.ceil(9 / list.length));
  const half = Array.from({ length: reps }, () => list).flat();
  const items = [...half, ...half];

  return (
    <div className="fade-edges overflow-hidden">
      <div
        className={`flex w-max gap-4 ${direction === 'left' ? 'marquee-left' : 'marquee-right'}`}
        style={{ animationDuration: `${Math.max(40, half.length * 5)}s` }}
      >
        {items.map((src, i) => (
          <div
            key={i}
            className="h-80 w-60 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg"
          >
            <img
              src={src}
              alt={`Client success story ${(i % half.length) + 1}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StoriesMarquee({ fallback = [] }) {
  const list = storyImages.length ? storyImages : fallback;
  if (list.length === 0) return null;

  const many = list.length >= 10;
  const mid = Math.ceil(list.length / 2);
  const rowA = many ? list.slice(0, mid) : list;
  const rowB = many ? list.slice(mid) : [...list].reverse();

  return (
    <section className="marquee-pause overflow-hidden bg-ink py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-300">
          Client Outcomes
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Recent Success Stories
        </h2>
        <p className="mx-auto mb-12 mt-3 max-w-xl text-white/60">
          A glimpse of the brands, websites and campaigns we&apos;ve helped grow.
        </p>
      </div>

      <div className="space-y-4">
        <Row list={rowA} direction="left" />
        <Row list={rowB} direction="right" />
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/case-study/"
          className="inline-flex rounded-full border border-white/25 px-7 py-3 font-medium text-white transition hover:bg-white/10"
        >
          See our case studies →
        </Link>
      </div>
    </section>
  );
}