import Contact from "@/components/Contact";
import GetInvolved from "@/components/GetInvolved";
import Hero from "@/components/Hero";
import Programmes from "@/components/Programmes";
import WhereWeWork from "@/components/WhereWeWork";
import { AboutIntro, CoreValues, Facts, FieldGallery, Leadership } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <AboutIntro withLink />
      <Programmes />
      <WhereWeWork />
      <FieldGallery />
      <CoreValues />
      <Leadership />
      <GetInvolved />
      <Contact />
    </>
  );
}
