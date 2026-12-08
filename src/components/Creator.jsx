import Section from './Section';
import { tiktok } from '../data/social';
import { FaTiktok, FiArrowUpRight } from './icons';

function Stat({ value, label, detail, large = false, className = '' }) {
  return (
    <div className={`flex flex-col-reverse justify-end bg-white p-5 dark:bg-zinc-950 sm:p-6 ${className}`}>
      <dt className="text-sm text-zinc-500 dark:text-zinc-400">
        {label}
        {detail && <span className="mt-1 block text-xs leading-relaxed text-zinc-500/90 dark:text-zinc-500">{detail}</span>}
      </dt>
      <dd className={`${large ? 'text-3xl sm:text-4xl' : 'text-2xl'} mb-1 font-semibold tracking-tight`}>{value}</dd>
    </div>
  );
}

function TopicBars({ topics }) {
  const max = Math.max(...topics.map((t) => t.value));
  return (
    <ul className="space-y-3.5">
      {topics.map((t) => (
        <li key={t.label} className="group" title={`${t.label}: ${t.value} questions`}>
          <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
            <span className="text-zinc-700 dark:text-zinc-300">{t.label}</span>
            <span className="font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{t.value}</span>
          </div>
          <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800" aria-hidden>
            <div
              className="h-2 rounded-full bg-emerald-500 transition-[filter] group-hover:brightness-110 dark:bg-emerald-400"
              style={{ width: `${(t.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Creator() {
  return (
    <Section
      id="creator"
      eyebrow="Content creator"
      title="Helping students find their way into tech"
      intro="On TikTok I share practical guidance on AI, careers, university choices and skill roadmaps — and I answer people one-to-one in comments and DMs."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* Channel + engagement */}
        <div className="flex flex-col gap-6" data-reveal>
          <div className="card flex items-center justify-between gap-4 p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                <FaTiktok className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-semibold">{tiktok.handle}</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {tiktok.channel.map((c) => `${c.value} ${c.label.toLowerCase()}`).join(' · ')}
                </p>
              </div>
            </div>
            <a href={tiktok.url} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0 !px-4 !py-2">
              Follow <FiArrowUpRight aria-hidden />
            </a>
          </div>

          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
              <h3 className="font-semibold">Last 365 days</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{tiktok.period} · TikTok Analytics</p>
            </div>
            <dl className="grid grid-cols-2 gap-px bg-zinc-200 dark:bg-zinc-800 sm:grid-cols-3">
              {tiktok.engagement.map((s, i) => (
                <Stat
                  key={s.label}
                  value={s.value}
                  label={s.label}
                  large={i === 0}
                  className={i === 0 ? 'col-span-2 sm:col-span-1 sm:row-span-2 sm:justify-center' : ''}
                />
              ))}
            </dl>
          </div>
        </div>

        {/* Impact + topics */}
        <div className="card flex flex-col overflow-hidden" data-reveal>
          <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
            <h3 className="font-semibold">Impact, by the numbers</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Counted from real comment and DM replies — not estimated engagement.</p>
          </div>
          <dl className="grid gap-px bg-zinc-200 dark:bg-zinc-800 sm:grid-cols-3">
            {tiktok.impact.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </dl>
          <div className="border-t border-zinc-200 p-6 dark:border-zinc-800">
            <h4 className="mb-4 text-sm font-semibold">What people asked me about</h4>
            <TopicBars topics={tiktok.topics} />
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-xs leading-relaxed text-zinc-500 dark:text-zinc-500">
        <span className="font-semibold">Methodology:</span> {tiktok.methodology}
      </p>
    </Section>
  );
}
