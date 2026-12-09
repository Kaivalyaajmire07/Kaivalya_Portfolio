import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/education';

export function EducationTimeline({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="education" className="relative border-b border-gold-400/15 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold-300">
              02 / Academic Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
              Education <span className="silver-text">Timeline</span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-gold-400/25 bg-obsidian-850/80 px-4 py-2 font-mono text-xs text-silver-200">
            <GraduationCap className="h-4 w-4 text-gold-300" />
            2021 – 2027 Academic Track
          </div>
        </div>

        <div className="mt-12 space-y-6 border-l border-gold-400/30 pl-6 sm:pl-8">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={reducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="chrome-panel-strong relative rounded-3xl p-6 sm:p-7"
            >
              <span className="absolute -left-[31px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#121612] bg-gold-300 shadow-[0_0_10px_#dfb468] sm:-left-[39px]" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-jade-300">
                  {edu.duration}
                </span>
                <span className="rounded-full border border-gold-400/35 bg-gold-400/15 px-3.5 py-1 font-mono text-xs font-semibold text-gold-200">
                  {edu.scoreLabel}: {edu.scoreValue}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-silver-100 sm:text-2xl">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-silver-200 sm:text-base">
                {edu.specialization}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-silver-300 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-gold-300" />
                {edu.institution} — {edu.location}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
