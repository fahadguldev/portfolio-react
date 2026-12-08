import Section from './Section';
import { experience, education } from '../data/experience';

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I’ve been shipping"
      intro="Two-plus years building production software at AitchTech, from leading a SaaS build to blockchain and enterprise AI products."
    >
      {experience.map((job) => (
        <article key={job.company} className="card p-6 sm:p-8" data-reveal>
          <header className="flex flex-col gap-1 border-b border-zinc-200 pb-6 dark:border-zinc-800 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                {job.company} · {job.location}
              </p>
            </div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{job.period}</p>
          </header>

          <ol className="mt-6 grid gap-6 lg:grid-cols-3">
            {job.products.map((p) => (
              <li key={p.name} className="flex flex-col rounded-xl bg-zinc-50 p-5 dark:bg-zinc-900/60">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold">{p.name}</h4>
                  {p.lead && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                      Team lead
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{p.type}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label={`${p.name} tech stack`}>
                  {p.stack.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </article>
      ))}

      <article className="card mt-6 flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8" data-reveal>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Education</p>
          <h3 className="mt-1 text-lg font-semibold">{education.degree}</h3>
          <p className="text-zinc-600 dark:text-zinc-400">{education.school}</p>
        </div>
        <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400 sm:max-w-sm sm:text-right">
          {education.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </article>
    </Section>
  );
}
