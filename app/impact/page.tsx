import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";
import { FACTS, PROGRAMMES, REGIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "AHDAI at a glance: where we work, what we deliver and how we measure progress.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our highlight"
        title={
          <>
            Our impact, <span className="serif-it">at a glance.</span>
          </>
        }
        lede="AHDAI was founded in 2025. As programmes deliver results we will publish verified figures here."
        img="field/cleanup-sweeping.jpg"
        pos="50% 60%"
        crumbs={[{ label: "Our Highlight" }, { label: "Our Impact" }]}
      />
      <section>
        <div className="wrap section-pad stack-48">
          <div className="impact-grid">
            {FACTS.map((f) => (
              <div key={f.label} className="impact-card">
                <span className="impact-card__big">{f.big}</span>
                <span className="impact-card__label">{f.label}</span>
              </div>
            ))}
          </div>
          <div className="impact-note">
            <strong>Measured, then published.</strong>
            <p>We will share beneficiary numbers and programme results here once they have been verified by AHDAI.</p>
          </div>
        </div>
      </section>
      <section className="band-dark">
        <div className="wrap section-pad stack-48">
          <div className="stack-16">
            <span className="eyebrow eyebrow--amber">Where we deliver</span>
            <h2 className="h-big">
              Six sectors, <span className="serif-it">three</span> regions.
            </h2>
          </div>
          <div className="card-grid card-grid--3">
            {REGIONS.map((r) => (
              <div key={r.key} className="dark-card">
                <h3 className="dark-card__title">{r.name}</h3>
                <p>{r.states}</p>
              </div>
            ))}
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
