/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

type Crumb = { label: string; href?: string };

export default function PageHero({
  eyebrow,
  title,
  lede,
  img,
  pos = "50% 50%",
  crumbs,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  img?: string;
  pos?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className={img ? "page-hero page-hero--img" : "page-hero"}>
      {img && (
        <>
          <img src={`/assets/${img}`} alt="" className="page-hero__img" style={{ objectPosition: pos }} />
          <div className="page-hero__shade" />
        </>
      )}
      <div className="wrap page-hero__inner">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                <span aria-hidden="true"> / </span>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className="hero__kicker">{eyebrow}</div>
        <h1 className="page-hero__title">{title}</h1>
        {lede && <p className="page-hero__lede">{lede}</p>}
      </div>
    </section>
  );
}
