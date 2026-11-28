import Contact from "@/components/Contact";
import GetInvolved from "@/components/GetInvolved";
import Hero from "@/components/Hero";
import Programmes from "@/components/Programmes";
import WhereWeWork from "@/components/WhereWeWork";
import { AboutIntro, Facts, FieldGallery, Leadership, ValuesMarquee } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <AboutIntro withLink />
      <ValuesMarquee />
      <Programmes />
      <WhereWeWork />
      <FieldGallery />
      <Leadership />
      <GetInvolved />
      <Contact />
    </>
  );
}
