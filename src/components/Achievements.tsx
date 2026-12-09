import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';

export function Achievements({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="achievements" className="relative border-b border-gold-400/15 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold-300">
            07 / Leadership &amp; Execution
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
            Achievements &amp; <span className="silver-text">Leadership</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="chrome-panel flex flex-col justify-between rounded-3xl p-6 transition hover:border-gold-400/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-jade-400/35 bg-jade-600/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-jade-300">
                    {item.tag}
                  </span>
                  <Award className="h-4 w-4 text-gold-300" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-silver-100">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-silver-200 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
