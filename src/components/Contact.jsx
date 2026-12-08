import { useState } from 'react';
import { profile, socials } from '../data/profile';
import { socialIcons, FiMail, FiCopy, FiCheck, FiDownload } from './icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-14 text-center text-white sm:px-12 sm:py-20" data-reveal>
          <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Contact</p>
          <h2 id="contact-title" className="relative mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Let’s build something useful together
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-zinc-400">
            {profile.available}. Based in {profile.location} and comfortable working remotely across time zones.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn bg-white text-zinc-900 hover:bg-zinc-200">
              <FiMail aria-hidden /> {profile.email}
            </a>
            <button type="button" onClick={copy} className="btn border border-zinc-700 text-zinc-100 hover:border-zinc-400">
              {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <a href={profile.cv} download className="btn border border-zinc-700 text-zinc-100 hover:border-zinc-400">
              <FiDownload aria-hidden /> CV
            </a>
          </div>
          <span className="sr-only" role="status">{copied ? 'Email copied to clipboard' : ''}</span>

          <ul className="relative mt-10 flex flex-wrap items-center justify-center gap-2">
            {socials.map((s) => {
              const Icon = socialIcons[s.id];
              return (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Icon aria-hidden /> {s.handle}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <footer className="container-page mt-16 flex flex-col items-center justify-between gap-2 border-t border-zinc-200 pt-8 text-sm text-zinc-500 dark:border-zinc-800 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.alias}</p>
        <a href="#top" className="link-quiet !text-zinc-500">Back to top ↑</a>
      </footer>
    </section>
  );
}
