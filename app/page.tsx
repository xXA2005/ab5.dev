"use client";

import { motion } from "framer-motion";
import WaveBackground from "@/components/WaveBackground";
import SideNav from "@/components/SideNav";
import BottomNav from "@/components/BottomNav";
import SectionContent from "@/components/SectionContent";
import HomeSection from "@/components/sections/HomeSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { sections } from "@/lib/sectionThemes";

const sectionComponents = [
  HomeSection,
  SkillsSection,
  ProjectsSection,
  EducationSection,
  ContactSection,
];

export default function Home() {
  const { currentSection, goToSection } = useSectionNavigation();

  return (
    <div className="relative h-dvh overflow-hidden text-white">
      <WaveBackground sectionIndex={currentSection} />

      <SideNav
        currentSection={currentSection}
        onSectionChange={goToSection}
      />
      <BottomNav
        currentSection={currentSection}
        onSectionChange={goToSection}
      />

      <motion.div
        className="flex h-full"
        animate={{ x: `-${currentSection * 100}vw` }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {sectionComponents.map((Section, index) => (
          <div key={sections[index].id} className="h-full w-screen shrink-0">
            <SectionContent
              sectionKey={sections[index].id}
              isActive={currentSection === index}
            >
              <Section />
            </SectionContent>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
