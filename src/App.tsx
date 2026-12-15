import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { AboutEditorialView } from './components/sections/AboutEditorialView';
import { SkillsSection } from './components/sections/SkillsSection';
import { SkillsShowcaseView } from './components/sections/SkillsShowcaseView';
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
  const [skillsShowcaseOpen, setSkillsShowcaseOpen] = useState(false);

  const activeView: 'home' | 'about' | 'skills' = aboutEditorialOpen
    ? 'about'
    : skillsShowcaseOpen
      ? 'skills'
      : 'home';

  const handleNavigateHomeSection = (sectionId: string) => {
    setAboutEditorialOpen(false);
    setSkillsShowcaseOpen(false);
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
        <Navbar
          activeView={activeView}
          onOpenAbout={() => {
            setSkillsShowcaseOpen(false);
            setAboutEditorialOpen(true);
          }}
          onOpenSkills={() => {
            setAboutEditorialOpen(false);
            setSkillsShowcaseOpen(true);
          }}
          onNavigateHomeSection={handleNavigateHomeSection}
        />
        <main>
          <HeroSection
            onOpenAbout={() => {
              setSkillsShowcaseOpen(false);
              setAboutEditorialOpen(true);
            }}
          />
          <AboutSection
            onOpenAbout={() => {
              setSkillsShowcaseOpen(false);
              setAboutEditorialOpen(true);
            }}
          />
          <SkillsSection
            onOpenSkills={() => {
              setAboutEditorialOpen(false);
              setSkillsShowcaseOpen(true);
            }}
          />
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
          onNavigateHomeSection={handleNavigateHomeSection}
        />

        <SkillsShowcaseView
          isOpen={skillsShowcaseOpen}
          onClose={() => setSkillsShowcaseOpen(false)}
          onNavigateHomeSection={handleNavigateHomeSection}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
