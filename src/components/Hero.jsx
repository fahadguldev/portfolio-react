import { profile, socials, heroStats } from '../data/profile';
import { socialIcons, FiDownload, FiMapPin, FiArrowUpRight } from './icons';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-emerald-100/70 to-transparent blur-3xl dark:from-emerald-500/10"
      />
      <div className="container-page">
        <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.currentRole} @ {profile.company} · {profile.available}
            </p>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-zinc-700 dark:text-zinc-300 sm:text-2xl">
              {profile.title} building{' '}
              <span className="text-emerald-600 dark:text-emerald-400">AI-powered products</span>
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{profile.summary}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                View my work
              </a>
              <a href={profile.cv} download className="btn-ghost">
                <FiDownload aria-hidden /> Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin aria-hidden /> {profile.location}
              </span>
              <span className="hidden h-4 w-px bg-zinc-300 dark:bg-zinc-700 sm:block" aria-hidden />
              <ul className="flex items-center gap-1">
                {socials.map((s) => {
                  const Icon = socialIcons[s.id];
                  return (
                    <li key={s.id}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="grid h-9 w-9 place-items-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="relative mx-auto w-56 sm:w-72 md:w-full md:max-w-sm">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-emerald-200/60 via-transparent to-zinc-200/60 blur-xl dark:from-emerald-500/15 dark:to-zinc-700/20" aria-hidden />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="720"
              height="911"
              {...{ fetchpriority: "high" }}
              decoding="async"
              className="aspect-[4/5] w-full rounded-[1.75rem] border border-zinc-200 object-cover object-top shadow-xl shadow-zinc-900/5 dark:border-zinc-800"
            />
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 lg:grid-cols-4">
          {heroStats.map((s) => (
            <div key={s.label} className="bg-white p-5 dark:bg-zinc-950 sm:p-6">
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">{s.label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-right">
          <a href="#creator" className="link-quiet text-xs">
            See creator impact <FiArrowUpRight aria-hidden />
          </a>
        </p>
      </div>
    </section>
  );
}
