import Hero from "@/components/Hero";
import { GalleryStrip, GiveBand, ReachBand, WaysHome } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <ReachBand />
      <WaysHome />
      <GalleryStrip />
      <GiveBand />
    </>
  );
}
