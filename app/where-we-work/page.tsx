/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhereWeWork from "@/components/WhereWeWork";
import { CtaBand } from "@/components/sections";
import { ORG, REGION_DETAILS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Where we work",
  description: "AHDAI operates in eight states across the North-East, North-West and North-Central regions of Nigeria.",
};

export default function WherePage() {
  return (
    <>
      <PageHero
        eyebrow="Where we work"
        title={
          <>
            Eight states. <span className="serif-it">Three</span> regions.
          </>
        }
        lede="From our head office in Maiduguri, we reach communities across the North-East, North-West and North-Central regions of Nigeria."
        img="field/cleanup-field.jpg"
        pos="50% 55%"
        crumbs={[{ label: "Where we work" }]}
      />

      <WhereWeWork />

      <section className="band-dark">
        <div className="wrap section-pad stack-48">
          <div className="stack-16">
            <span className="eyebrow eyebrow--amber">Regions</span>
            <h2 className="h-big">
              Across <span className="serif-it">Northern</span> Nigeria.
            </h2>
          </div>
          <div className="card-grid card-grid--3">
            {REGION_DETAILS.map((r) => (
              <div key={r.key} className="region-card">
                <div className="region-card__media">
                  <img src={`/assets/${r.img}`} alt="" style={{ objectPosition: r.pos }} loading="lazy" />
                </div>
                <div className="region-card__body">
                  <h3 className="dark-card__title">{r.name}</h3>
                  <div className="chips">
                    {r.states.map((s) => (
                      <span key={s} className="glass-chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap section-pad hq-block">
          <div className="stack-16">
            <span className="eyebrow">Head office</span>
            <h2 className="h-big">
              Maiduguri, <span className="serif-it">Borno State.</span>
            </h2>
          </div>
          <div className="side-card">
            <p className="hq-block__addr">{ORG.address}</p>
            <div className="pill-row">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Kashim Shetima Plaza, Bama Road, Maiduguri")}`}
                className="btn-dark"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
              <a href={ORG.phone.href} className="btn-soft">
                {ORG.phone.label}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
