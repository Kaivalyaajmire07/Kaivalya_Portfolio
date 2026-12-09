import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  RefreshCw,
  Sparkles as SparklesIcon,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface Hero3DProps {
  reducedMotion: boolean;
}

/**
 * Generates an authentic warm-paper graphite pencil sketch using Gaussian blur + Color Dodge
 * directly from Kaivalya's real photograph, and defaults cleanly to his Studio Portrait.
 */
function PortraitSketchShowcase({ portraitUrl }: { portraitUrl: string }) {
  const sketchCanvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'photo' | 'sketch' | 'auto'>('photo');
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [sketchReady, setSketchReady] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = portraitUrl;
    img.onload = () => {
      if (!active || !sketchCanvasRef.current) return;
      const canvas = sketchCanvasRef.current;
      const w = 420;
      const h = Math.round((img.height / img.width) * w) || 420;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, w, h);
      const baseData = ctx.getImageData(0, 0, w, h);

      const blurCanvas = document.createElement('canvas');
      blurCanvas.width = w;
      blurCanvas.height = h;
      const bCtx = blurCanvas.getContext('2d');
      if (!bCtx) return;
      bCtx.filter = 'grayscale(100%) invert(100%) blur(6px)';
      bCtx.drawImage(img, 0, 0, w, h);
      const invBlurData = bCtx.getImageData(0, 0, w, h);

      const bd = baseData.data;
      const id = invBlurData.data;
      const out = ctx.createImageData(w, h);
      const od = out.data;

      for (let i = 0; i < bd.length; i += 4) {
        const gray = 0.299 * bd[i] + 0.587 * bd[i + 1] + 0.114 * bd[i + 2];
        const invBlur = id[i];
        const dodged =
          invBlur >= 254 ? 255 : Math.min(255, Math.round((gray * 255) / (255 - invBlur)));
        // Warm parchment paper tone (no pure white)
        const v = Math.max(28, Math.min(238, Math.round(dodged * 0.92)));
        od[i] = v;
        od[i + 1] = Math.round(v * 0.97);
        od[i + 2] = Math.round(v * 0.9);
        od[i + 3] = 255;
      }

      ctx.putImageData(out, 0, 0);
      setSketchReady(true);
    };

    return () => {
      active = false;
    };
  }, [portraitUrl]);

  const showSketch = mode === 'sketch' || (mode === 'auto' && hovered);
  const showPhoto = !showSketch;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  return (
    <div className="relative flex flex-col items-center">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setTilt({ rx: 0, ry: 0 });
        }}
        onMouseMove={handleMouseMove}
        onClick={() => setMode((m) => (m === 'photo' ? 'sketch' : 'photo'))}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setMode((m) => (m === 'photo' ? 'sketch' : 'photo'));
          }
        }}
        aria-label="Toggle between Studio Portrait and Graphite Sketch of Kaivalya Mohan Ajmire"
        className="group relative w-full max-w-[360px] cursor-pointer select-none rounded-[26px] p-[1px] transition-transform duration-300"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          background:
            'linear-gradient(140deg, rgba(223,180,104,0.55) 0%, rgba(74,163,126,0.28) 50%, rgba(223,180,104,0.4) 100%)',
        }}
      >
        <div className="relative aspect-[4/4.4] overflow-hidden rounded-[25px] bg-[#171c16] shadow-chrome-strong">
          <img
            src={portraitUrl}
            alt="Kaivalya Mohan Ajmire — Studio Portrait"
            className={`h-full w-full object-cover object-top transition-all duration-500 ${
              showPhoto ? 'scale-100 opacity-100' : 'scale-[1.01] opacity-0'
            }`}
          />

          <canvas
            ref={sketchCanvasRef}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
              showSketch && sketchReady ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121612]/90 via-transparent to-transparent" />

          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-gold-400/35 bg-[#121612]/80 px-3 py-1 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-jade-300 shadow-[0_0_8px_#7ad1ab]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-gold-200">
              {showSketch ? 'Graphite Sketch' : 'Studio Portrait'}
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-2xl border border-gold-400/25 bg-[#121612]/85 px-4 py-3 backdrop-blur-md">
            <div>
              <p className="font-display text-sm font-semibold text-silver-100">Kaivalya Ajmire</p>
              <p className="font-mono text-[11px] text-silver-300">B.Tech AI &amp; Data Science</p>
            </div>
            <span className="rounded-lg border border-gold-400/30 bg-gold-400/15 px-2.5 py-1 font-mono text-[10px] text-gold-200">
              Click to Switch
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-full border border-gold-400/20 bg-obsidian-850/80 p-1">
        <button
          type="button"
          onClick={() => setMode('photo')}
          className={`rounded-full px-3.5 py-1 font-mono text-[11px] transition ${
            mode === 'photo'
              ? 'bg-gold-400 text-[#121612] font-semibold'
              : 'text-silver-300 hover:text-gold-200'
          }`}
        >
          Original Photo
        </button>
        <button
          type="button"
          onClick={() => setMode('sketch')}
          className={`rounded-full px-3.5 py-1 font-mono text-[11px] transition ${
            mode === 'sketch'
              ? 'bg-gold-400 text-[#121612] font-semibold'
              : 'text-silver-300 hover:text-gold-200'
          }`}
        >
          Pencil Sketch
        </button>
        <button
          type="button"
          onClick={() => setMode('auto')}
          className={`rounded-full px-3.5 py-1 font-mono text-[11px] transition ${
            mode === 'auto'
              ? 'bg-gold-400 text-[#121612] font-semibold'
              : 'text-silver-300 hover:text-gold-200'
          }`}
        >
          Hover Sketch
        </button>
      </div>
    </div>
  );
}

export function Hero3D({ reducedMotion }: Hero3DProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const currentRole = useMemo(() => PROFILE.rotatingRoles[roleIndex], [roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-gold-400/15 pt-24 pb-16"
    >
      {/* Warm bronze/emerald ambient atmosphere */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-jade-400/10 blur-[150px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-gold-400/25 bg-obsidian-850/75 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-jade-300 shadow-[0_0_10px_#7ad1ab]" />
            <span className="font-mono text-xs text-gold-200">
              AI &amp; Data Science Engineer
            </span>
            <span className="text-silver-500">•</span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-silver-300">
              <MapPin className="h-3 w-3 text-jade-300" /> {PROFILE.location}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-silver-100 sm:text-6xl">
            Hi, I&apos;m{' '}
            <span className="silver-text block sm:inline">Kaivalya Mohan Ajmire</span>
          </h1>

          {/* Interactive Role Flip-Board inspired by Video 1 */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-display text-lg font-medium text-silver-200 sm:text-2xl">
              Core Focus
            </span>
            <button
              type="button"
              onClick={() => setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length)}
              className="group relative inline-flex items-center gap-3 rounded-2xl border border-gold-400/40 bg-gradient-to-b from-gold-400/20 to-obsidian-850/90 px-5 py-2.5 shadow-chrome backdrop-blur-xl transition hover:border-gold-300"
              title="Click to cycle specialization"
            >
              <motion.span
                key={currentRole}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-display text-lg font-semibold tracking-tight text-silver-100 sm:text-2xl"
              >
                {currentRole}
              </motion.span>
              <RefreshCw className="h-4 w-4 text-gold-300 transition-transform duration-300 group-hover:rotate-180" />
            </button>
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-jade-300 sm:text-sm">
            {PROFILE.identityLine}
          </p>

          <blockquote className="mt-5 max-w-2xl border-l-2 border-gold-400/55 pl-4 text-base font-light italic text-silver-200 sm:text-lg">
            &ldquo;{PROFILE.tagline}&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-[#121612] shadow-chrome-strong transition hover:bg-gold-300"
            >
              <Layers className="h-4 w-4" />
              Explore My Work
            </a>
            <a
              href="#certifications"
              className="inline-flex items-center gap-2 rounded-full border border-jade-400/40 bg-jade-600/25 px-6 py-3 text-sm font-medium text-silver-100 transition hover:border-jade-300 hover:bg-jade-600/40"
            >
              View Certifications
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={() => setResumeMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-obsidian-850/80 px-5 py-3 text-sm font-medium text-gold-200 transition hover:border-gold-300 hover:text-silver-100"
              >
                <FileText className="h-4 w-4" />
                Download Resume
              </button>
              {resumeMenuOpen && (
                <div className="chrome-panel-strong absolute left-0 top-full z-30 mt-2 w-72 rounded-2xl p-2 shadow-2xl">
                  {PROFILE.resumes.map((res) => (
                    <a
                      key={res.url}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setResumeMenuOpen(false)}
                      className="flex items-start justify-between gap-2 rounded-xl p-2.5 text-left transition hover:bg-gold-400/15"
                    >
                      <div>
                        <p className="text-xs font-semibold text-silver-100">{res.label}</p>
                        <p className="mt-0.5 text-[11px] text-silver-300">{res.focus}</p>
                      </div>
                      <Download className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'B.Tech CGPA', value: '8.3 / 10' },
              { label: 'Core Projects', value: '06' },
              { label: 'Virtual Internships', value: '08' },
              { label: 'Verified Certs', value: '12' },
            ].map((stat) => (
              <div key={stat.label} className="chrome-panel rounded-2xl px-4 py-3">
                <p className="font-display text-xl font-bold text-gold-300">{stat.value}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-silver-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <PortraitSketchShowcase portraitUrl={PROFILE.portraitUrl} />

          <div className="mt-4 flex items-center justify-center gap-5 text-xs text-silver-300">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-gold-300"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-gold-300"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-jade-300">
              <SparklesIcon className="h-3 w-3" /> Real Photo + Sketch Layer
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
