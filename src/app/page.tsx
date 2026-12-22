import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import BentoGrid from "@/components/BentoGrid";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Journey from "@/components/journey";
import Certifications from "@/components/certifications";
import Contact from "@/components/contact";

export default function Home(){
  return(
    <main className="min-h-screen bg-[#08080c]">
      <Navbar />
      <Hero />
      <BentoGrid />
      <Skills />
      <Projects />
      <Journey />
      <Certifications />
      <Contact />
    </main>
  );
}