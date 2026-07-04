import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import WhatDrivesMe from "@/components/WhatDrivesMe";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <Skills />
      <div className="hidden md:block">
        <WhatDrivesMe />
      </div>
      <Projects />
      <div className="hidden md:block">
        <Journey />
      </div>
      <Experience />
      <Achievements />
      <Contact />
    </div>
  );
}
