import { useState } from 'react';
import Section from './Section';
import { certificates, extracurricular } from '../data/certificates';
import { FiArrowUpRight } from './icons';

export default function Certificates() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? certificates : certificates.slice(0, 6);

  return (
    <Section
      id="certifications"
      eyebrow="Learning"
      title="Certifications"
      intro={`${certificates.length} verified certificates across AI, Python, React, SQL, Git and Linux.`}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <li key={c.title} className="card group relative overflow-hidden" data-reveal>
            <div className="aspect-[16/10] overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <img
                src={c.image}
                alt=""
                loading="lazy"
                decoding="async"
                width="1000"
                height="625"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-start justify-between gap-3 p-5">
              <div>
                <h3 className="font-semibold leading-snug">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                    {c.title}
                  </a>
                </h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {[c.issuer, c.date].filter(Boolean).join(' · ') || c.tags.join(' · ')}
                </p>
              </div>
              <FiArrowUpRight aria-hidden className="mt-1 shrink-0 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white" />
            </div>
          </li>
        ))}
      </ul>

      {certificates.length > 6 && (
        <div className="mt-8 text-center">
          <button type="button" className="btn-ghost" onClick={() => setShowAll((s) => !s)}>
            {showAll ? 'Show fewer' : `Show all ${certificates.length} certificates`}
          </button>
        </div>
      )}

      <details className="card group mt-10 p-6" data-reveal>
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
          Beyond code — awards in arts, writing and leadership
          <span className="text-zinc-400 transition-transform group-open:rotate-45" aria-hidden>+</span>
        </summary>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {extracurricular.map((e) => (
            <li key={e.title}>
              <a href={e.image} target="_blank" rel="noopener noreferrer" className="block">
                <img
                  src={e.image}
                  alt={e.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full rounded-xl border border-zinc-200 object-cover dark:border-zinc-800"
                />
                <span className="mt-2 block text-sm text-zinc-600 dark:text-zinc-400">{e.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
    </Section>
  );
}
