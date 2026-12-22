import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { LittleCornerSection } from "@/components/LittleCornerSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="paper-grain min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <LittleCornerSection />
        <ContactSection />
      </main>
    </div>
  );
}
