import { Roadmap } from "@/synapse/home/roadmap";
import { About, Belonging, Events, FocusAreas, Hero, Team } from "@/synapse/home/sections";

// The Events preview depends on the clock, so rebuild this page at most once an hour.
export const revalidate = 3600;

/** Home: hero, About, Key focus areas, the learning Roadmap, Events preview, the team, and where Synapse sits in TATVA and STC. */
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <FocusAreas />
      <Roadmap />
      <Events />
      <Team />
      <Belonging />
    </main>
  );
}
