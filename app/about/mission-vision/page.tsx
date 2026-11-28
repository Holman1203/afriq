import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { CoreValues, CtaBand } from "@/components/sections";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description: "AHDAI's mission, vision and core values: healthy, resilient and protected communities across Northern Nigeria.",
};

export default function MissionVisionPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title={
          <>
            Mission, vision <span className="serif-it">&amp; values.</span>
          </>
        }
        lede="What we are here to do, the future we are working towards, and the principles that guide every decision we make."
        img="children/children-playing.jpg"
        pos="50% 62%"
        crumbs={[{ label: "Who we are", href: "/about" }, { label: "Mission & Vision" }]}
      />
      <section>
        <div className="wrap section-pad">
          <div className="about__cards">
            <div className="mv-card mv-card--mission">
              <span className="mv-card__title">Mission</span>
              <p>
                To improve the wellbeing of vulnerable populations through integrated humanitarian and development interventions in
                Health, Nutrition, Food Security &amp; Livelihoods, Child Protection and WASH.
              </p>
            </div>
            <div className="mv-card mv-card--vision">
              <span className="mv-card__title">Vision</span>
              <p>
                To build healthy, resilient, and protected communities with equitable access to health, nutrition, food security and
                livelihoods, child protection, and WASH services.
              </p>
            </div>
          </div>
        </div>
      </section>
      <CoreValues />
      <CtaBand />
    </>
  );
}
