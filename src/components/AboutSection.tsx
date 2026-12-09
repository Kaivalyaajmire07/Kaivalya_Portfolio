import { motion } from 'framer-motion';
import { BrainCircuit, Database, LineChart, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function AboutSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="about" className="relative border-b border-gold-400/15 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold-300">
              01 / Professional Identity
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
              I build AI &amp; data systems <span className="silver-text">that think.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-silver-200 sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-silver-400">
                Core Professional Attributes
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-jade-400/30 bg-jade-600/15 px-3.5 py-1.5 font-mono text-xs text-jade-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="chrome-panel-strong silver-border-glow rounded-3xl p-6">
              <div className="flex items-center gap-2.5 text-silver-100">
                <BrainCircuit className="h-5 w-5 text-gold-300" />
                <h3 className="font-display text-lg font-semibold">Areas of Interest</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROFILE.primarySpecializations.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-gold-400/35 bg-gold-400/15 px-3.5 py-2 text-xs font-semibold text-gold-200 transition hover:border-gold-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="chrome-panel rounded-3xl p-6">
              <div className="flex items-center gap-2.5 text-silver-100">
                <Terminal className="h-5 w-5 text-jade-300" />
                <h3 className="font-display text-lg font-semibold">Technical Knowledge</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROFILE.secondarySpecializations.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-gold-400/20 bg-obsidian-900/75 px-3 py-1.5 font-mono text-xs text-silver-200 transition hover:border-jade-400/45"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="chrome-panel rounded-2xl p-4">
                <Database className="h-4 w-4 text-gold-300" />
                <p className="mt-2 font-display text-sm font-semibold text-silver-100">
                  Data-to-Decision
                </p>
                <p className="mt-1 text-xs text-silver-300">
                  EDA, ETL, SQL &amp; BI pipelines turning noisy records into executive clarity.
                </p>
              </div>
              <div className="chrome-panel rounded-2xl p-4">
                <LineChart className="h-4 w-4 text-jade-300" />
                <p className="mt-2 font-display text-sm font-semibold text-silver-100">
                  Explainable AI
                </p>
                <p className="mt-1 text-xs text-silver-300">
                  Predictive models, SHAP reasoning &amp; evidence-grounded RAG systems.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
