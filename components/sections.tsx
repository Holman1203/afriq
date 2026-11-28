/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { FACTS, FIELD_PHOTOS, ORG, VALUES } from "@/lib/data";

// Drop a portrait into /public/assets and set this path to replace the placeholder.
const ED_PORTRAIT: string | null = null;

export function Facts() {
  return (
    <section className="facts" aria-label="Key facts">
      <div className="facts__card">
        {FACTS.map((f) => (
          <div key={f.label} className="fact">
            <span className="fact__big">{f.big}</span>
            <span className="fact__label">{f.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutIntro({ withLink = false }: { withLink?: boolean }) {
  return (
    <section id="about">
      <div className="wrap section-pad about__inner">
        <div className="about__split">
          <div className="about__text">
            <span className="eyebrow">Who we are</span>
            <h2 className="about__title">
              Emergency assistance and long-term development for people affected by{" "}
              <span className="serif-it">conflict and natural disasters.</span>
            </h2>
            <p className="about__lead">
              AHDAI is a woman-led national NGO founded in 2025 and based in Maiduguri, Borno State. It combines emergency
              assistance with longer-term resilience and development programmes for vulnerable people affected by conflict and
              natural disasters, working with a stated commitment to neutrality and nonpartisanship.
            </p>
            {withLink && (
              <Link href="/about" className="text-link">
                More about AHDAI →
              </Link>
            )}
          </div>
          <div className="about__photos" aria-hidden="true">
            <img className="about__photo about__photo--a" src="/assets/clean-water.jpg" alt="" />
            <img className="about__photo about__photo--b" src="/assets/tree-planting.jpg" alt="" />
            <div className="about__badge">
              <strong>2025</strong>
              <span>Founded in Maiduguri, Borno State</span>
            </div>
          </div>
        </div>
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
  );
}

const VALUE_DETAILS: Record<string, { text: string; icon: React.ReactNode }> = {
  Humanity: {
    text: "Every person deserves dignity and care, especially in a crisis.",
    icon: <path d="M12 21s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12c-2.3 4.6-9.3 9-9.3 9Z" />,
  },
  Integrity: {
    text: "We act honestly and do the right thing, even when no one is watching.",
    icon: <path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6l-8-3Zm-3 9 2.2 2.2L15.5 10" />,
  },
  Accountability: {
    text: "We answer to the communities we serve, our partners and our donors.",
    icon: <path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />,
  },
  Teamwork: {
    text: "Lasting change comes from working side by side with communities and partners.",
    icon: <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm10 9v-1.5a3.5 3.5 0 0 0-2.5-3.3M15.5 4.2a3.5 3.5 0 0 1 0 6.6" />,
  },
  Dedication: {
    text: "We stay committed to the people we serve, long after the emergency headlines fade.",
    icon: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
  },
};

export function CoreValues() {
  return (
    <section id="values" className="values" aria-labelledby="values-title">
      <div className="wrap section-pad">
        <div className="values__head">
          <span className="eyebrow">What guides us</span>
          <h2 id="values-title" className="values__title">
            Our core <span className="serif-it">values</span>
          </h2>
        </div>
        <ul className="values__grid">
          {VALUES.map((v, i) => (
            <li key={v} className="value-card">
              <span className="value-card__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="value-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {VALUE_DETAILS[v]?.icon}
                </svg>
              </span>
              <h3 className="value-card__name">{v}</h3>
              <p className="value-card__text">{VALUE_DETAILS[v]?.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Leadership() {
  return (
    <section id="leadership" className="leadership">
      <div className="leadership__card">
        <div className="leadership__photo">
          {ED_PORTRAIT ? (
            <img src={ED_PORTRAIT} alt={`${ORG.director.name}, Executive Director`} />
          ) : (
            <div className="photo-placeholder">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              Portrait — {ORG.director.name}, Executive Director
            </div>
          )}
        </div>
        <div className="leadership__body">
          <span className="eyebrow">Leadership</span>
          <h2 className="leadership__name">{ORG.director.name}</h2>
          <span className="leadership__role">Executive Director</span>
          <div className="leadership__links">
            <a href={ORG.director.phone.href} className="chip-link">
              {ORG.director.phone.label}
            </a>
            <a href={ORG.director.email.href} className="chip-link">
              {ORG.director.email.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FieldGallery() {
  return (
    <section aria-labelledby="field-title">
      <div className="wrap section-pad stack-48">
        <div className="split-head">
          <div className="stack-16">
            <span className="eyebrow">From the field</span>
            <h2 id="field-title" className="h-big">
              Community <span className="serif-it">clean-up.</span>
            </h2>
          </div>
          <p className="field__lede">
            AHDAI staff and community volunteers working together to clear waste and keep shared spaces healthy.
          </p>
        </div>
        <div className="field-grid">
          {FIELD_PHOTOS.map((p, i) => (
            <figure key={p.img} className={`field-photo field-photo--${i}`}>
              <img src={`/assets/${p.img}`} alt={p.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-band__inner">
        <h2 className="h-big">
          Stand with <span className="serif-it">communities</span> in Northern Nigeria.
        </h2>
        <div className="hero__actions">
          <Link href="/get-involved?way=partner" className="btn-dark btn-lg">
            Partner with us
          </Link>
          <Link href="/get-involved" className="btn-outline">
            Volunteer
          </Link>
          <Link href="/contact" className="btn-soft">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
