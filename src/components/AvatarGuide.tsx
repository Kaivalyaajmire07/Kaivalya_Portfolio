import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, MessageSquare, Minimize2, Sparkles, X } from 'lucide-react';

interface AvatarGuideProps {
  activeSection: string;
  webglSupported: boolean;
  reducedMotion: boolean;
  onNavigate: (sectionId: string) => void;
}

const SECTION_PROMPTS: Record<string, { message: string; suggestionLabel: string; target: string }> = {
  home: {
    message: "Welcome! I'm Kaivalya's portfolio guide. Explore my education, doors, and AI/ML projects.",
    suggestionLabel: 'View Education',
    target: 'education',
  },
  about: {
    message: 'Learn about my B.Tech in AI & Data Science and how I translate data into practical intelligence.',
    suggestionLabel: 'Explore Education',
    target: 'education',
  },
  education: {
    message: 'Academic track: B.Tech AI & Data Science (8.3/10 CGPA) with Minor in Software Development.',
    suggestionLabel: 'Explore Project Doors',
    target: 'projects',
  },
  projects: {
    message: 'Hover any of the 6 colored doors to swing it open, then click to view its pop-up case study.',
    suggestionLabel: 'Explore Skills',
    target: 'skills',
  },
  skills: {
    message: 'Click any node in the 3D constellation to inspect my Python, ML, GenAI, BI, and FastAPI stack.',
    suggestionLabel: 'Virtual Internships',
    target: 'experience',
  },
  experience: {
    message: 'Filter my 8 completed virtual internships by year (2024–2026).',
    suggestionLabel: 'View 12 Certificates',
    target: 'certifications',
  },
  achievements: {
    message: 'Highlights from leading a 5-member placement analytics team and Hackathon 2025.',
    suggestionLabel: 'View Certificates',
    target: 'certifications',
  },
  certifications: {
    message: 'All 12 verified certificates appear once here — click View Certificate to inspect each original PDF.',
    suggestionLabel: 'Contact Kaivalya',
    target: 'contact',
  },
  contact: {
    message: 'Ready to collaborate on Data Science, Analytics, or AI Engineering? Send a direct message here.',
    suggestionLabel: 'Back to Top',
    target: 'home',
  },
};

function MiniGuideMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion || !coreRef.current) return;
    coreRef.current.rotation.y += delta * 0.7;
  });

  return (
    <>
      <ambientLight intensity={0.65} color="#f5efe4" />
      <directionalLight position={[3, 4, 3]} intensity={2.0} color="#dfb468" />
      <directionalLight position={[-3, -2, -2]} intensity={1.0} color="#4aa37e" />
      <Float speed={reducedMotion ? 0 : 2.5} floatIntensity={0.35}>
        <group ref={coreRef}>
          <mesh position={[0, 0.2, 0]}>
            <octahedronGeometry args={[0.45, 1]} />
            <meshStandardMaterial color="#dfb468" metalness={0.85} roughness={0.18} />
          </mesh>
          <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
            <torusGeometry args={[0.72, 0.035, 16, 64]} />
            <meshStandardMaterial color="#4aa37e" metalness={0.82} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.18, 0.34, 0.36, 16]} />
            <meshStandardMaterial color="#c99846" metalness={0.82} roughness={0.26} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

const QUICK_LINKS = [
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Project Doors' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export function AvatarGuide({
  activeSection,
  webglSupported,
  reducedMotion,
  onNavigate,
}: AvatarGuideProps) {
  const [dismissed, setDismissed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-gold-400/35 bg-[#151a15]/90 px-4 py-2.5 font-mono text-xs text-gold-200 shadow-chrome backdrop-blur-lg transition hover:border-gold-300"
      >
        <Compass className="h-4 w-4" /> Guide
      </button>
    );
  }

  const prompt = SECTION_PROMPTS[activeSection] ?? SECTION_PROMPTS.home;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="chrome-panel-strong silver-border-glow w-72 rounded-2xl p-4 sm:w-80"
          >
            <div className="flex items-center justify-between border-b border-gold-400/15 pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-gold-300" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-gold-200">
                  Portfolio Guide
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="rounded-lg p-1 text-silver-300 transition hover:bg-gold-400/15 hover:text-gold-200"
                  aria-label="Minimize guide"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  className="rounded-lg p-1 text-silver-300 transition hover:bg-gold-400/15 hover:text-gold-200"
                  aria-label="Dismiss guide"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-silver-200">{prompt.message}</p>

            <button
              type="button"
              onClick={() => {
                onNavigate(prompt.target);
              }}
              className="mt-3 w-full rounded-xl bg-gold-400 px-3 py-2 text-xs font-semibold text-[#121612] transition hover:bg-gold-300"
            >
              {prompt.suggestionLabel}
            </button>

            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-gold-400/15 pt-3">
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                    activeSection === link.id
                      ? 'border-gold-400 bg-gold-400/20 text-gold-200'
                      : 'border-gold-400/20 text-silver-300 hover:border-gold-300 hover:text-gold-200'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <p className="mt-2.5 font-mono text-[9px] text-silver-400">
              Interactive navigation helper (curated section hints).
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-label="Toggle 3D Portfolio Navigation Assistant"
        className="group relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-gold-400/45 bg-[#151a15]/90 shadow-chrome-strong backdrop-blur-xl transition hover:scale-105 hover:border-gold-300"
      >
        {webglSupported ? (
          <div className="h-full w-full pointer-events-none">
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 2.3], fov: 45 }} gl={{ alpha: true }}>
              <Suspense fallback={null}>
                <MiniGuideMesh reducedMotion={reducedMotion} />
              </Suspense>
            </Canvas>
          </div>
        ) : (
          <MessageSquare className="h-6 w-6 text-gold-200" />
        )}
        <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#121612] bg-jade-300" />
      </button>
    </div>
  );
}
