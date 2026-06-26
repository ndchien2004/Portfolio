import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HorizontalDeck } from "@/components/deck/HorizontalDeck";
import { Panel } from "@/components/deck/Panel";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

// Order + labels for the page-dot navigation; ids match each Panel.
const deckSections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "achievements", label: "Awards" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <HorizontalDeck sections={deckSections}>
          <Panel id="hero" bleed>
            <Hero />
          </Panel>
          <Panel id="about">
            <About />
          </Panel>
          <Panel id="skills">
            <Skills />
          </Panel>
          <Panel id="experience" wide>
            <Experience />
          </Panel>
          <Panel id="work">
            <Projects />
          </Panel>
          <Panel id="achievements">
            <Certifications />
          </Panel>
          <Panel id="contact">
            <Contact />
          </Panel>
        </HorizontalDeck>
      </main>
      <Footer />
    </>
  );
}
