/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";
import { PROGRAMMES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Health, Nutrition, WASH, Child Protection, Education, and Food Security & Livelihoods programmes across Northern Nigeria.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title={
          <>
            Six sectors. <span className="serif-it">One</span> community.
          </>
        }
        lede="Integrated humanitarian and development interventions that meet urgent needs and build resilience for the long term."
        img="children/children-playing.jpg"
        pos="50% 35%"
        crumbs={[{ label: "Programmes" }]}
      />

      <section>
        <div className="wrap section-pad">
          <div className="prog-cards">
            {PROGRAMMES.map((p, i) => (
              <Link key={p.slug} href={`/programmes/${p.slug}`} className="prog-card">
                <div className="prog-card__media">
                  <img src={`/assets/${p.img}`} alt="" style={{ objectPosition: p.pos }} loading="lazy" />
                  <span className="prog-card__num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="prog-card__body">
                  <h2 className="prog-card__name">{p.name}</h2>
                  <p>{p.lede}</p>
                  <ul className="prog-card__items">
                    {p.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <span className="prog-card__more">
                    Learn more <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
