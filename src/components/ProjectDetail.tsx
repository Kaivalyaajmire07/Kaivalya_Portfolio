import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';

interface ProjectDetailProps {
  project: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

export function ProjectDetail({ project, onSelectProject, onClose }: ProjectDetailProps) {
  const [zoomed, setZoomed] = useState(false);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  useEffect(() => {
    setZoomed(false);
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121612]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="chrome-panel-strong silver-border-glow relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            {/* Top Navigation Bar inside Popup */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-gold-400/15 pb-3">
              <div className="flex items-center gap-2">
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="inline-flex items-center gap-1 rounded-full border border-gold-400/25 px-3 py-1.5 font-mono text-[11px] text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Door {prevProject.number}
                  </button>
                )}
                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="inline-flex items-center gap-1 rounded-full border border-gold-400/25 px-3 py-1.5 font-mono text-[11px] text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
                  >
                    Door {nextProject.number} <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-[#121612]/85 px-3 py-1.5 font-mono text-[11px] text-silver-200 transition hover:border-gold-300 hover:text-gold-200"
              >
                Close <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="font-mono text-xs uppercase tracking-widest text-jade-300">
              Door {project.number} · {project.category}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-silver-100 sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-silver-400">Timeline: {project.timeline}</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-gold-400/25 bg-[#121612]">
              {project.mainImage.url && (
                <div className="relative">
                  <div className={zoomed ? 'max-h-[70vh] overflow-auto' : 'max-h-[420px] overflow-hidden'}>
                    <img
                      src={project.mainImage.url}
                      alt={project.mainImage.caption}
                      onClick={() => setZoomed((z) => !z)}
                      className={`w-full cursor-zoom-in transition duration-300 ${
                        zoomed ? 'scale-150 cursor-zoom-out origin-top-left' : 'object-contain'
                      }`}
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-gold-400/15 bg-[#171c16] px-4 py-2.5">
                    <p className="text-xs text-silver-200">{project.mainImage.caption}</p>
                    <button
                      type="button"
                      onClick={() => setZoomed((z) => !z)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-400/35 px-3 py-1 font-mono text-[11px] text-gold-200 transition hover:bg-gold-400/15"
                    >
                      {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                      {zoomed ? 'Reset Zoom' : 'Zoom Image'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-gold-300">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-silver-200">{project.description}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-gold-300">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-silver-300">
                    {project.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-gold-300">
                    My Contribution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-silver-300">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-gold-300">
                    Key Features
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-silver-200 sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade-300" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.reportedMetrics.length > 0 && (
                  <div className="rounded-2xl border border-gold-400/20 bg-obsidian-950/60 p-4">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-gold-300">
                      Reported Results
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs text-silver-100 sm:text-sm">
                      {project.reportedMetrics.map((m) => (
                        <li key={m}>• {m}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-gold-300">
                    Technologies Used
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-gold-400/25 bg-obsidian-950/60 px-3 py-1 font-mono text-xs text-silver-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {(project.githubUrl || project.liveUrl || project.referenceUrl) && (
              <div className="mt-8 flex flex-wrap gap-3 border-t border-gold-400/15 pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-obsidian-900/70 px-5 py-2.5 text-xs font-semibold text-silver-100 transition hover:border-gold-300 hover:bg-gold-400/15"
                  >
                    <Github className="h-4 w-4" /> View GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-xs font-semibold text-[#121612] transition hover:bg-gold-300"
                  >
                    Open Live Deployment <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {project.referenceUrl && (
                  <a
                    href={project.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-jade-400/35 px-5 py-2.5 text-xs font-semibold text-jade-300 transition hover:border-jade-300"
                  >
                    View Project Post <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
