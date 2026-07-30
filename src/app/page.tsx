import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Approach } from "@/components/sections/Approach";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Stack } from "@/components/sections/Stack";
import { Work } from "@/components/sections/Work";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/*
        DIRECTION CONTRACT — codart.in landing page (Persuade)

        THESIS: A software company's site should be evidence, not a brochure. It
        refuses the agency-template arrangement — stock hero, three feature
        cards, logo wall, testimonials — and replaces the missing proof with a
        surface that is itself demonstrably well built.

        OWN-WORLD: Warm bone (#F0EDE6) on five layered near-blacks, one hot
        accent, one signal green. Geist for the display scale, Chivo Mono only
        where a label names a value or duration. Hairline rules and full-bleed
        index rows instead of cards; the accent owns one whole region (the
        closing band) rather than being scattered.

        STORY: The visitor learns Codart builds and *operates* software, sees the
        method in specifics rather than adjectives, and leaves an enquiry — or
        the email address, which is never more than a screen away.

        FIRST VIEWPORT: An interactive lattice the cursor deforms, "Engineering
        the Future." at display scale with Future. in accent, a concrete lead
        line explaining the offer, two CTAs with the primary first, and three
        verifiable facts pinned to the fold.

        FORM: Editorial index. Brief-pinned world (rig.ai's colour discipline,
        canvas interactivity) — direction fixed by the user's approved plan
        rather than dealt, so no concept seed was rolled.
      */}
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Approach />
        <Services />
        <Process />
        <Stack />
        <Work />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
