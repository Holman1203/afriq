import Link from "next/link";
import PageHero from "@/components/PageHero";
import { FOOTER_LINKS, ORG } from "@/lib/data";

export type LegalSection = { heading: string; body: React.ReactNode };

export default function LegalPage({
  eyebrow,
  title,
  lede,
  path,
  sections,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede: string;
  path: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lede={lede} crumbs={[{ label: eyebrow }]} />
      <section>
        <div className="wrap section-pad legal">
          <aside className="legal__side">
            <nav aria-label="Policies" className="legal__nav">
              {FOOTER_LINKS.map((l) => (
                <Link key={l.href} href={l.href} aria-current={l.href === path ? "page" : undefined}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="side-card">
              <span className="side-card__title">Contact</span>
              <a href={ORG.email.href}>{ORG.email.label}</a>
              <a href={ORG.phone.href}>{ORG.phone.label}</a>
            </div>
          </aside>
          <article className="prose">
            <p className="draft-note" role="note">
              Draft for review: this policy must be confirmed and approved by AHDAI before the website launches.
            </p>
            {sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
