import { useEffect, useState } from 'react';
import { ProjectItem } from './data/projects';
import { useEnvironmentCapabilities } from './hooks/useEnvironmentCapabilities';
import { CinematicLoader } from './components/CinematicLoader';
import { StudioBackdrop3D } from './components/StudioBackdrop3D';
import { Navbar } from './components/Navbar';
import { Hero3D } from './components/Hero3D';
import { AboutSection } from './components/AboutSection';
import { EducationTimeline } from './components/EducationTimeline';
import { DoorsPortalSection } from './components/DoorsPortalSection';
import { ProjectDetail } from './components/ProjectDetail';
import { Skills3D } from './components/Skills3D';
import { InternshipTimeline } from './components/InternshipTimeline';
import { Achievements } from './components/Achievements';
import { CertificationGallery } from './components/CertificationGallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AvatarGuide } from './components/AvatarGuide';

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'education',
  'projects',
  'skills',
  'experience',
  'achievements',
  'certifications',
  'contact',
];

export default function App() {
  const { webglSupported, reducedMotion, isMobile } = useEnvironmentCapabilities();
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
    );

    for (const id of OBSERVED_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#121612] text-[#f5efe4]">
      {!loaded && (
        <CinematicLoader onComplete={() => setLoaded(true)} reducedMotion={reducedMotion} />
      )}

      <StudioBackdrop3D
        webglSupported={webglSupported}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <Hero3D reducedMotion={reducedMotion} />

        <AboutSection reducedMotion={reducedMotion} />

        <EducationTimeline reducedMotion={reducedMotion} />

        <DoorsPortalSection
          onOpenProject={setActiveProject}
          reducedMotion={reducedMotion}
        />

        <Skills3D webglSupported={webglSupported} reducedMotion={reducedMotion} />

        <InternshipTimeline reducedMotion={reducedMotion} />

        <Achievements reducedMotion={reducedMotion} />

        <CertificationGallery reducedMotion={reducedMotion} />

        <ContactSection />
      </main>

      <Footer />

      <ProjectDetail
        project={activeProject}
        onSelectProject={setActiveProject}
        onClose={() => setActiveProject(null)}
      />

      <AvatarGuide
        activeSection={activeSection}
        webglSupported={webglSupported}
        reducedMotion={reducedMotion}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
