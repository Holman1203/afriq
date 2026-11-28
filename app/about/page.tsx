import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { AboutIntro, CtaBand, Facts, FieldGallery, Leadership } from "@/components/sections";
import { PROGRAMMES, VALUE_DETAILS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About us",
  description: "AHDAI is a woman-led national NGO founded in 2025 in Maiduguri, Borno State, combining emergency assistance with long-term development.",
};

const APPROACH = [
  {
    title: "Emergency assistance",
    text: "Life-saving support when conflict, displacement or natural disasters strike: health care, nutrition, safe water, protection and food.",
  },
  {
    title: "Resilience & development",
    text: "Longer-term programmes that help families recover, rebuild their livelihoods and withstand future shocks.",
  },
  {
    title: "Neutral & nonpartisan",
    text: "We serve people on the basis of need alone, with a firm commitment to neutrality and nonpartisanship.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AHDAI"
        title={
          <>
            A woman-led NGO from <span className="serif-it">Maiduguri.</span>
          </>
        }
        lede="Founded in 2025, AHDAI delivers life-saving humanitarian assistance and sustainable development interventions for vulnerable communities across Northern Nigeria."
        img="field/team-group-2.jpg"
        pos="50% 65%"
        crumbs={[{ label: "About" }]}
      />
      <Facts />
      <AboutIntro />

      <section className="band-dark">
        <div className="wrap section-pad stack-48">
          <div className="stack-16">
            <span className="eyebrow eyebrow--amber">Our approach</span>
            <h2 className="h-big">
              From crisis <span className="serif-it">to</span> recovery.
            </h2>
          </div>
          <div className="card-grid card-grid--3">
            {APPROACH.map((a, i) => (
              <div key={a.title} className="dark-card">
                <span className="dark-card__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="dark-card__title">{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap section-pad stack-48">
          <div className="stack-16">
            <span className="eyebrow">Core values</span>
            <h2 className="h-big">
              What <span className="serif-it">guides</span> us.
            </h2>
          </div>
          <div className="values-list">
            {VALUE_DETAILS.map((v) => (
              <div key={v.name} className="value-row">
                <span className="value-row__name">{v.name}</span>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FieldGallery />

      <Leadership />

      <section>
        <div className="wrap section-pad stack-48">
          <div className="split-head">
            <div className="stack-16">
              <span className="eyebrow">What we do</span>
              <h2 className="h-big">
                Six <span className="serif-it">integrated</span> sectors.
              </h2>
            </div>
            <Link href="/programmes" className="text-link">
              All programmes →
            </Link>
          </div>
          <div className="sector-chips">
            {PROGRAMMES.map((p) => (
              <Link key={p.slug} href={`/programmes/${p.slug}`} className="sector-chip">
                {p.name}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
