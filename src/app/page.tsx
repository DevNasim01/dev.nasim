import Navbar from "@/components/ui/Navbar";
import LandingHero from "@/components/sections/LandingHero";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import WhatIDoSection from "@/components/sections/WhatIDoSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import ContactFooterShell from "@/components/sections/ContactFooterShell";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-[#F2F4F7] text-[#212321]">
      <Navbar />

      <main className="w-full overflow-x-clip">
        <LandingHero />
        <AboutSection />
        <SkillsSection />
        <WhatIDoSection />
        <ProjectsSection />

        <ContactFooterShell>
          <ContactSection />
          <Footer />
        </ContactFooterShell>
      </main>
    </div>
  );
}
