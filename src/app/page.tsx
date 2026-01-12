import About from "@/components/shares/about/about";
import Clients from "@/components/shares/client/client";
import Contact from "@/components/shares/contact/contact";
import ExperienceBanner from "@/components/shares/experienceBanner/experienceBanner";
import HeroSection from "@/components/shares/home/heroSection";
import Projects from "@/components/shares/projects/projects";
import Services from "@/components/shares/services/services";
import Team from "@/components/shares/team/team";



export default function Home() {
  return (
    <main>
      <HeroSection />
      <ExperienceBanner />
      <About />
      <Services />

      <Projects />
      {/* @ts-ignore  */}
          {/* <Team /> */}
      {/* @ts-ignore  */}
      <Clients />
      <Contact />
    </main>
  );
}
