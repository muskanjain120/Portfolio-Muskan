import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { AboutEditorialView } from './components/sections/AboutEditorialView';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EducationSection } from './components/sections/EducationSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { SoftSkillsSection } from './components/sections/SoftSkillsSection';
import { ContactSection } from './components/sections/ContactSection';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';

export function App() {
  const [aboutEditorialOpen, setAboutEditorialOpen] = useState(false);

  const handleNavigateFromAbout = (sectionId: string) => {
    setAboutEditorialOpen(false);
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#14120B] text-[#FAF3E0]">
        <ScrollProgress />
        <CustomCursor />
        <Navbar onOpenAbout={() => setAboutEditorialOpen(true)} />
        <main>
          <HeroSection onOpenAbout={() => setAboutEditorialOpen(true)} />
          <AboutSection onOpenAbout={() => setAboutEditorialOpen(true)} />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <SoftSkillsSection />
          <ContactSection />
        </main>
        <Footer />

        <AboutEditorialView
          isOpen={aboutEditorialOpen}
          onClose={() => setAboutEditorialOpen(false)}
          onNavigateHomeSection={handleNavigateFromAbout}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
