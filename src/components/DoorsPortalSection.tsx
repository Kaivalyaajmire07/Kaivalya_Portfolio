import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';

interface DoorsPortalSectionProps {
  onOpenProject: (project: ProjectItem) => void;
  reducedMotion: boolean;
}

// 6 harmonious earthy/jewel door colors (zero blue, red, silver, black, or white)
const PROJECT_DOOR_PALETTES = [
  {
    doorBg: 'from-[#28664f] via-[#1b4737] to-[#102b21]',
    frameBorder: 'border-jade-300/55',
    plaqueBg: 'from-[#f2dba8] via-[#dfb468] to-[#c99846] text-[#121612]',
    glowBg: 'from-[#7ad1ab]/55 via-[#358565]/25 to-[#121612]',
    floorLight: 'from-[#4aa37e]/35 via-[#358565]/15 to-transparent',
    accentText: 'text-jade-300',
  },
  {
    doorBg: 'from-[#634375] via-[#452d53] to-[#281832]',
    frameBorder: 'border-[#b993cc]/55',
    plaqueBg: 'from-[#f2dba8] via-[#dfb468] to-[#c99846] text-[#121612]',
    glowBg: 'from-[#c7a1db]/55 via-[#7d5894]/25 to-[#121612]',
    floorLight: 'from-[#b993cc]/35 via-[#7d5894]/15 to-transparent',
    accentText: 'text-[#d8bae8]',
  },
  {
    doorBg: 'from-[#91552e] via-[#663a1e] to-[#3b2010]',
    frameBorder: 'border-[#e09d6e]/55',
    plaqueBg: 'from-[#f2dba8] via-[#dfb468] to-[#c99846] text-[#121612]',
    glowBg: 'from-[#eab083]/55 via-[#a66235]/25 to-[#121612]',
    floorLight: 'from-[#e09d6e]/35 via-[#a66235]/15 to-transparent',
    accentText: 'text-[#eab083]',
  },
  {
    doorBg: 'from-[#4c6b34] via-[#354c23] to-[#1d2b13]',
    frameBorder: 'border-[#a6cf82]/55',
    plaqueBg: 'from-[#f2dba8] via-[#dfb468] to-[#c99846] text-[#121612]',
    glowBg: 'from-[#b9de96]/55 via-[#587c3b]/25 to-[#121612]',
    floorLight: 'from-[#a6cf82]/35 via-[#587c3b]/15 to-transparent',
    accentText: 'text-[#b9de96]',
  },
  {
    doorBg: 'from-[#8f7124] via-[#634d16] to-[#362909]',
    frameBorder: 'border-gold-300/60',
    plaqueBg: 'from-[#f5efe4] via-[#e9c884] to-[#dfb468] text-[#121612]',
    glowBg: 'from-[#f2dba8]/60 via-[#c99846]/25 to-[#121612]',
    floorLight: 'from-[#dfb468]/35 via-[#c99846]/15 to-transparent',
    accentText: 'text-gold-300',
  },
  {
    doorBg: 'from-[#26605c] via-[#1a4340] to-[#0e2624]',
    frameBorder: 'border-[#7ec7be]/55',
    plaqueBg: 'from-[#f2dba8] via-[#dfb468] to-[#c99846] text-[#121612]',
    glowBg: 'from-[#93dad1]/55 via-[#2e736d]/25 to-[#121612]',
    floorLight: 'from-[#7ec7be]/35 via-[#2e736d]/15 to-transparent',
    accentText: 'text-[#93dad1]',
  },
];

export function DoorsPortalSection({ onOpenProject, reducedMotion }: DoorsPortalSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);

  const handleDoorClick = (project: ProjectItem) => {
    if (reducedMotion) {
      onOpenProject(project);
      return;
    }
    setOpeningId(project.id);
    setTimeout(() => {
      onOpenProject(project);
      setOpeningId(null);
    }, 300);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-gold-400/15 bg-[#141913]/90 py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-gold-400/[0.05] to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-300">
            03 / Things I&apos;ve Built
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
            Magic happens <span className="silver-text">behind the doors</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-silver-300">
            Six projects behind six interactive doors. Hover to swing a door open, and click any
            door to open its full case study, live screenshot, and links.
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const palette = PROJECT_DOOR_PALETTES[idx % PROJECT_DOOR_PALETTES.length];
            const isOpen = hoveredId === project.id || openingId === project.id;
            const isStepping = openingId === project.id;

            return (
              <motion.div
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="flex flex-col items-center text-center"
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(project.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => handleDoorClick(project)}
                  aria-label={`Open Project ${project.number}: ${project.title}`}
                  className={`door-stage group relative h-76 w-52 cursor-pointer select-none text-left transition-transform duration-500 focus:outline-none ${
                    isStepping ? 'scale-105' : 'hover:-translate-y-1.5'
                  }`}
                  style={{ height: '19.5rem' }}
                >
                  <div
                    className={`relative h-full w-full rounded-t-[28px] border p-2.5 transition duration-500 ${
                      isOpen
                        ? `${palette.frameBorder} bg-[#121612] shadow-chrome-strong`
                        : 'border-gold-400/25 bg-[#191f18] shadow-chrome'
                    }`}
                  >
                    {/* Interior chamber glimpsed when door swings open */}
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-t-[20px] bg-gradient-to-b ${palette.glowBg} p-4 text-center`}
                    >
                      <Sparkles className="mb-2 h-5 w-5 text-gold-200 animate-pulse" />
                      <p className="font-display text-sm font-bold text-silver-100">
                        {project.shortTitle}
                      </p>
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-widest text-gold-200">
                        Click to Open →
                      </p>
                    </div>

                    {/* Swinging Colored 3D Door Leaf */}
                    <div
                      className={`door-leaf absolute inset-2.5 flex flex-col justify-between rounded-t-[20px] border border-gold-200/30 bg-gradient-to-b ${palette.doorBg} p-5 shadow-2xl ${
                        isOpen ? 'door-leaf-open' : ''
                      }`}
                    >
                      <div
                        className={`mt-2 rounded-lg bg-gradient-to-r ${palette.plaqueBg} px-3 py-2 text-center shadow-md`}
                      >
                        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] opacity-80">
                          Door {project.number}
                        </p>
                        <p className="mt-0.5 font-display text-[11px] font-bold leading-tight">
                          {project.shortTitle}
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        <div className="mx-auto h-12 w-28 rounded-md border border-gold-200/25 bg-[#121612]/20 shadow-inner" />
                        <div className="mx-auto h-12 w-28 rounded-md border border-gold-200/25 bg-[#121612]/20 shadow-inner" />
                      </div>

                      <div className="flex items-center justify-between pb-1.5">
                        <span className="font-mono text-[10px] text-silver-100/85">
                          {project.technologies.slice(0, 2).join(' · ')}
                        </span>
                        <div className="h-3.5 w-3.5 shrink-0 rounded-full bg-gradient-to-br from-gold-200 to-gold-500 shadow-[0_0_12px_rgba(223,180,104,0.65)]" />
                      </div>
                    </div>
                  </div>

                  {/* Ambient Floor Light Spill */}
                  <div
                    className={`pointer-events-none mx-auto -mt-1 h-7 w-44 rounded-full bg-gradient-to-b ${palette.floorLight} blur-md transition-opacity duration-500 ${
                      isOpen ? 'opacity-100' : 'opacity-35'
                    }`}
                  />
                </button>

                {/* Project Title + Concise One-Line Description below each door */}
                <h3 className={`mt-4 font-display text-base font-bold ${palette.accentText}`}>
                  {project.title}
                </h3>
                <p className="mt-1.5 max-w-xs line-clamp-1 text-xs text-silver-300">
                  {project.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
