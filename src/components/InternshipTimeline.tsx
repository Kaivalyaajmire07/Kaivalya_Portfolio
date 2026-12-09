import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { INTERNSHIPS } from '../data/experience';

const INTERNSHIP_YEARS = ['All', '2026', '2025', '2024'];

export function InternshipTimeline({ reducedMotion }: { reducedMotion: boolean }) {
  const [selectedYear, setSelectedYear] = useState('All');

  const visibleInternships =
    selectedYear === 'All'
      ? INTERNSHIPS
      : INTERNSHIPS.filter((item) => item.year === selectedYear);

  const displayYear = selectedYear === 'All' ? '2026' : selectedYear;

  return (
    <section id="experience" className="relative border-b border-gold-400/15 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold-300">
              06 / Virtual Internships &amp; Training
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
              Let&apos;s go back <span className="silver-text">in time.</span>
            </h2>

            <div className="mt-6 select-none font-display text-7xl font-bold tracking-tighter sm:text-8xl">
              <span className="silver-text">{displayYear}</span>
            </div>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-jade-400/35 bg-jade-600/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-jade-300">
              <Briefcase className="h-3.5 w-3.5" />8 Completed Virtual Internships
            </div>

            <p className="mt-4 max-w-sm text-sm text-silver-300">
              Industry-supported virtual internships completed across Data Science, AI/ML, Data
              Engineering, Cloud, SQL &amp; DBMS, Java Full Stack, and Network Security.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {INTERNSHIP_YEARS.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                    selectedYear === yr
                      ? 'border-gold-400 bg-gold-400 text-[#121612] font-semibold'
                      : 'border-gold-400/20 text-silver-300 hover:border-gold-300 hover:text-gold-200'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-4 border-l border-gold-400/25 pl-6">
              {visibleInternships.map((intern, idx) => (
                <motion.div
                  key={intern.id}
                  initial={reducedMotion ? false : { opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="chrome-panel relative rounded-2xl p-5"
                >
                  <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#121612] bg-jade-300" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-gold-400/30 bg-gold-400/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold-200">
                      {intern.programType}
                    </span>
                    <span className="font-mono text-xs text-silver-300">
                      {intern.period} · {intern.duration}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-base font-bold text-silver-100 sm:text-lg">
                    {intern.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-jade-300">{intern.organization}</p>
                  <p className="mt-2 text-xs leading-relaxed text-silver-200 sm:text-sm">
                    {intern.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {intern.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-gold-400/15 bg-obsidian-950/60 px-2.5 py-1 font-mono text-[10px] text-silver-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="mt-5 font-mono text-[11px] text-silver-400">
              All certificate PDFs for these virtual internships are displayed once in the dedicated
              Certifications section below.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
