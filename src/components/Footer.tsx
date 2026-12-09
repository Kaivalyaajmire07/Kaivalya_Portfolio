import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-gold-400/15 bg-[#101410] py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-gold-400/15 pb-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-400/40 bg-gold-400/15 font-mono text-xs font-bold text-gold-200">
                KA
              </span>
              <div>
                <p className="font-display text-base font-bold text-silver-100">{PROFILE.name}</p>
                <p className="font-mono text-[11px] text-silver-300">
                  {PROFILE.headlineRole} · {PROFILE.location}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-silver-300">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold-300">Navigation</p>
            <ul className="mt-3 space-y-2 text-xs text-silver-200">
              <li><a href="#about" className="hover:text-gold-300">About Me</a></li>
              <li><a href="#education" className="hover:text-gold-300">Education</a></li>
              <li><a href="#projects" className="hover:text-gold-300">Project Doors (06)</a></li>
              <li><a href="#skills" className="hover:text-gold-300">Interactive Skills</a></li>
              <li><a href="#certifications" className="hover:text-gold-300">Certifications (12)</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold-300">Connect</p>
            <ul className="mt-3 space-y-2 text-xs text-silver-200">
              <li>
                <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 hover:text-gold-300">
                  <Mail className="h-3.5 w-3.5 text-jade-300" /> {PROFILE.email}
                </a>
              </li>
              <li>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gold-300">
                  <Github className="h-3.5 w-3.5 text-jade-300" /> GitHub
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gold-300">
                  <Linkedin className="h-3.5 w-3.5 text-jade-300" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-silver-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Three.js.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/25 px-3.5 py-1.5 font-mono text-[11px] text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
          >
            Back to Top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
