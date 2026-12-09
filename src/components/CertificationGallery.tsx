import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, FileText, FolderOpen, ShieldCheck, X } from 'lucide-react';
import {
  CERTIFICATE_FOLDER_URL,
  CERTIFICATIONS,
  CertificateItem,
} from '../data/certifications';
import { PdfThumbnail } from './PdfThumbnail';

const CATEGORIES = [
  'All',
  'Virtual Internship',
  'Academic / NPTEL',
  'Technical Training',
  'Industry Simulation',
] as const;

export function CertificationGallery({ reducedMotion }: { reducedMotion: boolean }) {
  const [filter, setFilter] = useState<string>('All');
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const visibleCerts = useMemo(() => {
    if (filter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!activeCert) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeCert]);

  return (
    <section id="certifications" className="relative border-b border-gold-400/15 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold-300">
              08 / Single Verified Credential Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
              12 Unique <span className="silver-text">Certifications</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-silver-300">
              Every certificate is displayed once in this dedicated gallery with its original aspect
              ratio and verified PDF source.
            </p>
          </div>

          <a
            href={CERTIFICATE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-gold-400/35 bg-gold-400/10 px-5 py-2.5 text-xs font-semibold text-gold-200 transition hover:border-gold-300 hover:bg-gold-400/20"
          >
            <FolderOpen className="h-4 w-4" />
            Google Drive Certificate Folder
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                filter === cat
                  ? 'border-gold-400 bg-gold-400 text-[#121612] font-semibold'
                  : 'border-gold-400/20 text-silver-300 hover:border-gold-300 hover:text-gold-200'
              }`}
            >
              {cat} {cat === 'All' ? `(${CERTIFICATIONS.length})` : ''}
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              className="chrome-panel group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:border-gold-400/45 hover:shadow-chrome"
            >
              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                className="relative w-full overflow-hidden border-b border-gold-400/15 bg-[#171c16] p-3 text-left"
                aria-label={`View certificate: ${cert.title}`}
              >
                <div className="overflow-hidden rounded-xl border border-gold-400/20 bg-[#f5efe4]">
                  <PdfThumbnail pdfUrl={cert.pdfUrl} alt={cert.title} scale={1.35} />
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-jade-300">
                    <span>{cert.category}</span>
                    <span className="text-silver-400">{cert.date}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-silver-100">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-silver-200">{cert.issuer}</p>

                  <div className="mt-3 space-y-1 rounded-xl border border-gold-400/15 bg-obsidian-950/60 px-3 py-2.5 font-mono text-[11px]">
                    <p className="text-silver-200 truncate">
                      <span className="text-silver-400">{cert.credentialLabel}: </span>
                      {cert.credentialId}
                    </p>
                    {cert.scoreOrGrade && <p className="text-gold-200">{cert.scoreOrGrade}</p>}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-xs font-semibold text-[#121612] transition hover:bg-gold-300"
                  >
                    <Eye className="h-3.5 w-3.5" /> View Certificate
                  </button>
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open original PDF in new tab"
                    className="inline-flex items-center justify-center rounded-full border border-gold-400/30 p-2 text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
                  >
                    <FileText className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121612]/85 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="chrome-panel-strong silver-border-glow relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate viewer"
                className="sticky top-0 float-right z-20 rounded-full border border-gold-400/35 bg-[#121612]/85 p-2 text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-jade-300">
                <ShieldCheck className="h-4 w-4 text-gold-300" />
                {activeCert.category} · {activeCert.date}
              </div>
              <h3 className="mt-2 pr-10 font-display text-2xl font-bold text-silver-100">
                {activeCert.title}
              </h3>
              <p className="mt-1 text-sm text-silver-200">{activeCert.issuer}</p>

              <div className="mt-5 overflow-hidden rounded-2xl border border-gold-400/30 bg-[#f5efe4] p-2">
                <PdfThumbnail pdfUrl={activeCert.pdfUrl} alt={activeCert.title} scale={2.2} />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gold-400/15 pt-4">
                <div className="space-y-1 font-mono text-xs text-silver-200">
                  <p>
                    <span className="text-silver-400">{activeCert.credentialLabel}: </span>
                    <span className="text-silver-100">{activeCert.credentialId}</span>
                  </p>
                  {activeCert.scoreOrGrade && <p className="text-gold-200">{activeCert.scoreOrGrade}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CERTIFICATE_FOLDER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 px-4 py-2.5 text-xs font-semibold text-silver-100 transition hover:border-gold-300 hover:bg-gold-400/15"
                  >
                    <FolderOpen className="h-3.5 w-3.5" /> Google Drive Folder
                  </a>
                  <a
                    href={activeCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-xs font-semibold text-[#121612] transition hover:bg-gold-300"
                  >
                    Open Original PDF <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
