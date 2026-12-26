import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Navbar from "@/components/layouts/Navbar";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Events from "@/components/sections/Events";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Events />
        <Contact />
      </main>
    </>
  );
}
