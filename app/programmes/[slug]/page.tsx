/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";
import { PROGRAMMES, REGIONS } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROGRAMMES.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.lede } : {};
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const index = PROGRAMMES.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = PROGRAMMES[index];
  const next = PROGRAMMES[(index + 1) % PROGRAMMES.length];
  const prev = PROGRAMMES[(index + PROGRAMMES.length - 1) % PROGRAMMES.length];

  return (
    <>
      <PageHero
        eyebrow={`Programme ${String(index + 1).padStart(2, "0")} / ${String(PROGRAMMES.length).padStart(2, "0")}`}
        title={p.name}
        lede={p.lede}
        img={p.img}
        pos={p.pos}
        crumbs={[{ label: "Programmes", href: "/programmes" }, { label: p.name }]}
      />

      <section>
        <div className="wrap section-pad detail">
          <div className="detail__main">
            <p className="detail__intro">{p.intro}</p>
            <div className="stack-16">
              <span className="eyebrow">What we do</span>
              <div className="activity-list">
                {p.activities.map((a, i) => (
                  <div key={a.title} className="activity">
                    <span className="activity__num">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h2 className="activity__title">{a.title}</h2>
                      <p>{a.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="detail__side">
            <div className="side-card">
              <span className="side-card__title">Where we deliver</span>
              <ul className="side-card__list">
                {REGIONS.map((r) => (
                  <li key={r.key}>
                    <strong>{r.name}</strong>
                    <span>{r.states}</span>
                  </li>
                ))}
              </ul>
              <Link href="/where-we-work" className="text-link">
                See where we work →
              </Link>
            </div>
            <div className="side-card side-card--dark">
              <span className="side-card__title">Support {p.name}</span>
              <p>Sponsor this sector, offer technical or in-kind support, or partner with us to reach more families.</p>
              <div className="pill-row">
                <Link href="/get-involved?way=sponsor" className="btn-amber">
                  Sponsor this programme
                </Link>
              </div>
            </div>
            <div className="impact-note">
              <span className="eyebrow">Impact</span>
              <p>Verified results and case studies for this programme will be published here once approved by AHDAI.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="pager-wrap">
        <div className="wrap pager">
          <Link href={`/programmes/${prev.slug}`} className="pager__link">
            <span className="pager__dir">← Previous</span>
            <span className="pager__name">{prev.name}</span>
          </Link>
          <Link href={`/programmes/${next.slug}`} className="pager__link pager__link--next">
            <span className="pager__dir">Next →</span>
            <span className="pager__name">{next.name}</span>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
