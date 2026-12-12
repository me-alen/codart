import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";
import { MachineView } from "@/components/chrome/MachineView";
import { Hero } from "@/components/sections/Hero";
import { Approach } from "@/components/sections/Approach";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Forward } from "@/components/sections/Forward";
import { Stack } from "@/components/sections/Stack";
import { Work } from "@/components/sections/Work";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/*
        DIRECTION CONTRACT — codart.in landing page (Persuade)

        THESIS: A software company's site should be evidence, not a brochure.
        Real shipped work carries the first screen instead of decoration.

        OWN-WORLD: Warm bone (#F0EDE6) on layered near-blacks, one molten
        accent, one signal green. Geist for the display scale, Chivo Mono only
        where a label names a value. Hairline rules instead of cards; one framed
        object per screen at most.

        STORY: The visitor sees real work, learns Codart builds and *operates*
        software, reads the method in specifics, and leaves an enquiry.

        FIRST VIEWPORT: "Custom software, built and run with agents." at display
        scale, the lead with two actions directly under it, and a framed preview of shipped projects with a
        quiet switcher rising past the fold.

        ORDER: Hero, Forward (AI agentic delivery), Commitments, Services, Work,
        Process, Stack, FAQ, Contact.
        See DESIGN.md.
      */}
      <Nav />
      <main id="main">
        <Hero />
        <Forward />
        <Approach />
        <Services />
        <Work />
        <Process />
        <Stack />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MachineView />
    </>
  );
}
