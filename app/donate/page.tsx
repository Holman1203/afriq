import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ORG, PROGRAMMES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support AHDAI's humanitarian and development work in Northern Nigeria.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title={
          <>
            Give, and help families <span className="serif-it">rebuild.</span>
          </>
        }
        lede="Every contribution supports vulnerable families recovering from conflict and natural disasters."
        img="children/children-yellow.jpg"
        pos="50% 40%"
        crumbs={[{ label: "Donate" }]}
      />
      <section>
        <div className="wrap section-pad">
          <div className="detail">
            <div className="detail__main">
              <p className="detail__intro">
                Verified donation details will be published here once approved by AHDAI. In the meantime, please contact us and we will
                guide you on how to give.
              </p>
              <div className="hero__actions" style={{ animation: "none" }}>
                <a href={ORG.programmesEmail.href} className="btn-dark">
                  Email {ORG.programmesEmail.label}
                </a>
                <a href={ORG.phone.href} className="btn-outline">
                  Call {ORG.phone.label}
                </a>
              </div>
            </div>
            <aside className="detail__side">
              <div className="side-card">
                <span className="side-card__title">Choose a focus</span>
                <ul className="side-card__list">
                  {PROGRAMMES.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/programmes/${p.slug}`}>{p.name}</Link>
                      <span>→</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
