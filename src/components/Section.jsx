export default function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        <header className="mb-12 max-w-2xl" data-reveal>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              {eyebrow}
            </p>
          )}
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
