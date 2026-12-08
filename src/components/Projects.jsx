import { useMemo, useState } from 'react';
import Section from './Section';
import { featuredProjects, moreProjects, projectCategories } from '../data/projects';
import { FiArrowUpRight, FaGithub } from './icons';

function FeaturedCard({ project, index }) {
  const p = project;
  return (
    <article className="card group grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]" data-reveal>
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="text-zinc-400">{String(index + 1).padStart(2, '0')}</span>
          <span className="rounded-full border border-zinc-200 px-2.5 py-0.5 text-zinc-600 dark:border-zinc-700 dark:text-zinc-300">
            {p.kind}
          </span>
        </div>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-1 font-medium text-zinc-600 dark:text-zinc-300">{p.tagline}</p>
        <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>

        {p.metrics?.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse rounded-xl bg-zinc-50 px-3 py-3 dark:bg-zinc-900/70">
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">{m.label}</dt>
                <dd className="text-lg font-semibold tracking-tight">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {p.links.length > 0 ? (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {p.links.map((l, i) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className={i === 0 ? 'btn-primary !py-2' : 'btn-ghost !py-2'}
              >
                {l.label === 'Code' ? <FaGithub aria-hidden /> : null}
                {l.label}
                {l.label !== 'Code' ? <FiArrowUpRight aria-hidden /> : null}
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-auto pt-6 text-sm text-zinc-500 dark:text-zinc-400">
            {p.kind === 'Client project' ? 'Private client codebase — happy to walk through it in an interview.' : 'Demo available on request.'}
          </p>
        )}
      </div>

      <div className="flex flex-col border-t border-zinc-200 pt-6 dark:border-zinc-800 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">What I built</h4>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label={`${p.title} tech stack`}>
          {p.stack.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ArchiveCard({ p }) {
  const href = p.live || p.code;
  return (
    <li className="card group relative flex flex-col p-5 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600">
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-semibold">
          <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-2xl">
            {p.title}
          </a>
        </h4>
        <FiArrowUpRight aria-hidden className="mt-1 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-white" />
      </div>
      <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{p.description}</p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <ul className="flex flex-wrap gap-1.5">
          {p.stack.map((t) => (
            <li key={t} className="text-xs text-zinc-500 dark:text-zinc-400">{t}</li>
          ))}
        </ul>
        {p.live && p.code && (
          <a
            href={p.code}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 shrink-0 rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
            aria-label={`${p.title} source code`}
          >
            <FaGithub />
          </a>
        )}
      </div>
    </li>
  );
}

export default function Projects() {
  const [cat, setCat] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => (cat === 'All' ? moreProjects : moreProjects.filter((p) => p.category === cat)), [cat]);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects that solve real problems"
      intro="RAG and voice AI, distributed systems and live products — each with the decisions and numbers behind it."
    >
      <div className="space-y-6">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.title} project={p} index={i} />
        ))}
      </div>

      <div className="mt-20" data-reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold">More projects</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Client sites, experiments and coursework.</p>
          </div>
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
            {projectCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => {
                  setCat(c);
                  setShowAll(false);
                }}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  cat === c
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ArchiveCard key={p.title} p={p} />
          ))}
        </ul>

        {filtered.length > 6 && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setShowAll((s) => !s)} className="btn-ghost">
              {showAll ? 'Show fewer' : `Show all ${filtered.length}`}
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
