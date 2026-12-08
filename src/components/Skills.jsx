import Section from './Section';
import { skillGroups } from '../data/skills';

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolkit"
      title="Skills & technologies"
      intro="The stack I use day to day — from APIs and databases to LLM pipelines, CI/CD and AWS."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title} className="card p-6" data-reveal>
            <h3 className="text-sm font-semibold">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-lg border border-zinc-200 px-2.5 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
