import Section from './Section';
import { testimonials } from '../data/testimonials';

const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('');

export default function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="Kind words" title="What people say">
      <ul className="grid gap-4 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name} className="card p-6 sm:p-7" data-reveal>
            <figure className="flex h-full flex-col">
              <blockquote className="flex-1 leading-relaxed text-zinc-700 dark:text-zinc-300">“{t.body}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-zinc-900 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900" aria-hidden>
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-sm text-zinc-500 dark:text-zinc-400">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
