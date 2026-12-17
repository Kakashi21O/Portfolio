import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { BeyondTechSection } from "@/components/about/BeyondTechSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { GitHubSection } from "@/components/github/GitHubSection";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { FooterSection } from "@/components/footer/FooterSection";
import { getValoPlayerData, getChessPlayerData } from "@/lib/beyondtechsection";

export default async function Home() {
  const [valoData, chessData] = await Promise.all([
    getValoPlayerData(),
    getChessPlayerData(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <GitHubSection />
      <section id="journey">
        <AboutSection />
        <BeyondTechSection data={valoData} chessData={chessData} />
      </section>
      <section id="contact">
        <ResumeSection />
        <ContactSection />
      </section>
      <FooterSection />
    </div>
  );
}
