import type { Metadata } from "next";
import Link from "next/link";
import BankDetails from "@/components/BankDetails";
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
                Give by bank transfer. Your gift supports health, nutrition, safe water, protection, education and livelihoods for
                families affected by conflict and natural disasters.
              </p>
              <BankDetails />
              <div className="stack-16">
                <span className="eyebrow">Questions about giving?</span>
                <div className="hero__actions" style={{ animation: "none" }}>
                  <a href={ORG.programmesEmail.href} className="btn-dark">
                    Email {ORG.programmesEmail.label}
                  </a>
                  <a href={ORG.phone.href} className="btn-outline">
                    Call {ORG.phone.label}
                  </a>
                </div>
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
