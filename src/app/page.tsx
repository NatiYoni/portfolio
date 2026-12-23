import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { CompetitiveProgramming } from "@/components/sections/CompetitiveProgramming";
import { Contact } from "@/components/sections/Contact";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <CompetitiveProgramming />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
