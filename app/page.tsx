import Hero from "@/components/Hero";
import { GalleryStrip, GiveBand, ProgrammesHome, ReachBand, WaysHome } from "@/components/home";
import { AboutIntro } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <ProgrammesHome />
      <AboutIntro withLink />
      <ReachBand />
      <WaysHome />
      <GalleryStrip />
      <GiveBand />
    </>
  );
}
