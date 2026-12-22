import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Navbar from "@/components/layouts/Navbar";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
    </>
  );
}
