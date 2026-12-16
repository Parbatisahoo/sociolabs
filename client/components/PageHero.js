export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-center text-white">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-brand-600/40 blur-[110px]" />
      <div className="relative mx-auto max-w-3xl px-4">
        {eyebrow && (
          <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-300">
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
        {text && <p className="mt-4 text-white/70">{text}</p>}
      </div>
    </section>
  );
}