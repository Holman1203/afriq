import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { CtaBand, Leadership } from "@/components/sections";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the leadership of AHDAI, a woman-led national NGO based in Maiduguri, Borno State.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title={
          <>
            The people <span className="serif-it">behind</span> AHDAI.
          </>
        }
        lede="A woman-led team committed to neutral, nonpartisan humanitarian and development work."
        img="field/team-group-2.jpg"
        pos="50% 65%"
        crumbs={[{ label: "Who we are", href: "/about" }, { label: "Our Team" }]}
      />
      <div className="spacer" />
      <Leadership />
      <div className="spacer" />
      <CtaBand />
    </>
  );
}
