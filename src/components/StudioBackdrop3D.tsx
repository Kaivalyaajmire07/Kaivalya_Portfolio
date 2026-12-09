import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface StudioBackdrop3DProps {
  webglSupported: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
}

function ScrollResponsiveStudioScene({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const scrollRatio = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollRatio.current = window.scrollY / maxScroll;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !rigRef.current) return;
    const t = scrollRatio.current;
    // Camera-like glide through the 3D studio rig inspired by the reference walkthrough video
    const targetRotY = t * Math.PI * 1.4 + state.pointer.x * 0.18;
    const targetRotX = Math.sin(t * Math.PI * 2) * 0.14 + state.pointer.y * 0.1;
    const targetY = 0.4 - t * 1.1;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.045);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.045);
    rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, targetY, 0.05);
    void delta;
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#f5efe4" />
      <directionalLight position={[6, 6, 5]} intensity={1.8} color="#dfb468" />
      <directionalLight position={[-6, -3, 3]} intensity={1.1} color="#4aa37e" />

      <group ref={rigRef} position={[isMobile ? 0 : 1.6, 0.2, -2.2]}>
        <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={0.18} floatIntensity={0.28}>
          {/* Architectural studio desk / plane silhouette */}
          <mesh position={[0, -1.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.6, 2.75, 48]} />
            <meshStandardMaterial
              color="#dfb468"
              transparent
              opacity={0.12}
              metalness={0.7}
              roughness={0.35}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Champagne Gold orbital ring */}
          <mesh rotation={[Math.PI / 3, 0.25, 0]}>
            <torusGeometry args={[2.6, 0.016, 24, 120]} />
            <meshStandardMaterial color="#dfb468" metalness={0.85} roughness={0.24} />
          </mesh>

          {/* Emerald Jade counter-ring */}
          <mesh rotation={[-Math.PI / 4, 0.65, 0]}>
            <torusGeometry args={[2.05, 0.014, 24, 100]} />
            <meshStandardMaterial color="#4aa37e" metalness={0.8} roughness={0.28} />
          </mesh>

          {/* Wireframe geodesic data sphere */}
          <mesh>
            <icosahedronGeometry args={[1.4, 2]} />
            <meshStandardMaterial
              color="#c99846"
              wireframe
              transparent
              opacity={0.14}
            />
          </mesh>
        </Float>
      </group>

      <Sparkles
        count={isMobile ? 28 : 65}
        scale={[12, 8, 6]}
        size={1.4}
        speed={reducedMotion ? 0 : 0.22}
        opacity={0.38}
        color="#dfb468"
      />
    </>
  );
}

export function StudioBackdrop3D({
  webglSupported,
  reducedMotion,
  isMobile,
}: StudioBackdrop3DProps) {
  if (!webglSupported) {
    return <div className="pointer-events-none fixed inset-0 z-0 grid-silver-bg opacity-50" />;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-75">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 6.4], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ScrollResponsiveStudioScene reducedMotion={reducedMotion} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
