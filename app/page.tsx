import { Hero } from "@/components/hero/Hero";
import { StorySections } from "@/components/sections/StorySections";
import { HashScroll } from "@/components/HashScroll";

export default function Home() {
  return (
    <main>
      <Hero />
      <StorySections />
      <HashScroll />
    </main>
  );
}
