import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/skills';

interface Skills3DProps {
  webglSupported: boolean;
  reducedMotion: boolean;
}

function SkillNodeMesh({
  category,
  index,
  total,
  isActive,
  onSelect,
  reducedMotion,
}: {
  category: SkillCategory;
  index: number;
  total: number;
  isActive: boolean;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const angle = (index / total) * Math.PI * 2;
  const radius = 2.6;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const y = Math.sin(angle * 2) * 0.45;

  useFrame((_, delta) => {
    if (reducedMotion || !meshRef.current) return;
    meshRef.current.rotation.x += delta * (isActive ? 0.9 : 0.3);
    meshRef.current.rotation.y += delta * (isActive ? 1.1 : 0.45);
  });

  const renderGeometry = () => {
    switch (category.nodeShape) {
      case 'octahedron':
        return <octahedronGeometry args={[0.32, 0]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.31, 0]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[0.31, 0]} />;
      case 'torus':
        return <torusGeometry args={[0.24, 0.08, 16, 48]} />;
      case 'cone':
        return <coneGeometry args={[0.28, 0.48, 6]} />;
      case 'box':
        return <boxGeometry args={[0.42, 0.42, 0.42]} />;
      default:
        return <sphereGeometry args={[0.29, 24, 24]} />;
    }
  };

  return (
    <group position={[x, y, z]}>
      <Line
        points={[
          [0, 0, 0],
          [-x, -y, -z],
        ]}
        color={isActive ? '#dfb468' : '#4aa37e'}
        transparent
        opacity={isActive ? 0.85 : 0.35}
        lineWidth={isActive ? 1.8 : 1}
      />
      <Float speed={reducedMotion ? 0 : 2} floatIntensity={0.25}>
        <mesh
          ref={meshRef}
          scale={isActive ? 1.28 : 0.95}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(category.id);
          }}
        >
          {renderGeometry()}
          <meshStandardMaterial
            color={isActive ? '#dfb468' : '#4aa37e'}
            emissive={isActive ? '#c99846' : '#1b4737'}
            emissiveIntensity={isActive ? 0.35 : 0.12}
            metalness={0.8}
            roughness={isActive ? 0.2 : 0.36}
          />
        </mesh>
      </Float>
      <Html distanceFactor={8} position={[0, -0.56, 0]} center>
        <button
          type="button"
          onClick={() => onSelect(category.id)}
          className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition ${
            isActive
              ? 'border-gold-300 bg-gold-400 text-[#121612] font-semibold shadow-chrome'
              : 'border-gold-400/30 bg-[#121612]/90 text-silver-200 hover:border-gold-300 hover:text-gold-200'
          }`}
        >
          {category.shortTitle}
        </button>
      </Html>
    </group>
  );
}

function ConstellationScene({
  activeId,
  onSelect,
  reducedMotion,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const orbitGroupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion || !orbitGroupRef.current) return;
    orbitGroupRef.current.rotation.y += delta * 0.08;
  });

  return (
    <>
      <ambientLight intensity={0.55} color="#f5efe4" />
      <directionalLight position={[4, 6, 4]} intensity={2.0} color="#dfb468" />
      <directionalLight position={[-5, -4, -3]} intensity={1.1} color="#4aa37e" />

      <group ref={orbitGroupRef}>
        <mesh>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial color="#dfb468" metalness={0.85} roughness={0.2} wireframe />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.6, 0.014, 16, 120]} />
          <meshStandardMaterial color="#4aa37e" transparent opacity={0.45} metalness={0.8} roughness={0.25} />
        </mesh>

        {SKILL_CATEGORIES.map((cat, idx) => (
          <SkillNodeMesh
            key={cat.id}
            category={cat}
            index={idx}
            total={SKILL_CATEGORIES.length}
            isActive={cat.id === activeId}
            onSelect={onSelect}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>
    </>
  );
}

export function Skills3D({ webglSupported, reducedMotion }: Skills3DProps) {
  const [activeId, setActiveId] = useState<string>(SKILL_CATEGORIES[0].id);

  const activeCategory = useMemo(
    () => SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0],
    [activeId],
  );

  return (
    <section id="skills" className="relative border-b border-gold-400/15 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold-300">
              05 / Skills I Bring
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
              Interactive Skills <span className="silver-text">Constellation</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-silver-300">
            Select any node in the 3D network or category index below to inspect the exact tools,
            frameworks, and analytical methods I work with.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="chrome-panel relative h-[380px] overflow-hidden rounded-3xl lg:col-span-6 lg:h-[460px]">
            <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-gold-400/30 bg-[#121612]/80 px-3 py-1 backdrop-blur-md">
              <Cpu className="h-3.5 w-3.5 text-gold-300" />
              <span className="font-mono text-[11px] text-silver-200">
                Click any 3D node to inspect stack
              </span>
            </div>

            {webglSupported ? (
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 2.2, 6.2], fov: 44 }}
                gl={{ antialias: true, alpha: true }}
              >
                <Suspense fallback={null}>
                  <ConstellationScene
                    activeId={activeId}
                    onSelect={setActiveId}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>
              </Canvas>
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
                  Interactive Stack Orbit
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveId(cat.id)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                        cat.id === activeId
                          ? 'border-gold-400 bg-gold-400 text-[#121612]'
                          : 'border-gold-400/25 text-silver-200 hover:border-gold-300'
                      }`}
                    >
                      {cat.shortTitle}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {SKILL_CATEGORIES.map((cat, idx) => {
                const selected = cat.id === activeId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className={`group rounded-2xl border p-3.5 text-left transition ${
                      selected
                        ? 'border-gold-400/70 bg-gradient-to-br from-gold-400/20 to-jade-600/20 shadow-chrome'
                        : 'border-gold-400/15 bg-obsidian-850/60 hover:border-gold-400/40 hover:bg-obsidian-800/80'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-gold-300">0{idx + 1}</span>
                    <p className="mt-1 text-xs font-semibold text-silver-100">{cat.shortTitle}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-silver-300">
                      {cat.items.length} skills
                    </p>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeCategory.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="chrome-panel-strong silver-border-glow flex-1 rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-jade-300">
                    Selected Domain
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-silver-100">
                    {activeCategory.title}
                  </h3>
                </div>
                <span className="rounded-full border border-gold-400/35 bg-gold-400/15 px-3 py-1 font-mono text-xs text-gold-200">
                  {activeCategory.items.length} Technologies
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-silver-200">
                {activeCategory.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {activeCategory.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-gold-400/25 bg-obsidian-950/65 px-3.5 py-2 font-mono text-xs font-medium text-silver-100 transition hover:border-gold-300 hover:bg-gold-400/15"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
