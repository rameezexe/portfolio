import BootSequence from "@/components/BootSequence";
import SmoothScroll from "@/components/SmoothScroll";
import Scene from "@/components/Scene";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative crt-overlay">
      <BootSequence />
      <SmoothScroll />
      <Scene />
      <Nav />
      <Hero />
      <InteractiveTerminal />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}
