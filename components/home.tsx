"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FACTS, FIELD_PHOTOS, PROGRAMMES, WAYS } from "@/lib/data";

/* ---------- reveal on scroll ---------- */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${shown ? "reveal--in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- programme explorer ---------- */
export function ProgrammesHome() {
  const [i, setI] = useState(0);
  return (
    <section id="programmes-home" className="phome">
      <div className="wrap section-pad stack-48">
        <div className="phome__head">
          <div className="stack-16">
            <span className="eyebrow">What we do</span>
            <h2 className="h-big">
              Six programmes. <span className="serif-it">One mission.</span>
            </h2>
          </div>
          <div className="phome__side">
            <p>Integrated humanitarian and development support, from life-saving care today to lasting resilience tomorrow.</p>
            <Link href="/programmes" className="text-link">
              View all programmes →
            </Link>
          </div>
        </div>

        <div className="pacc" role="tablist" aria-label="Programmes">
          {PROGRAMMES.map((p, n) => {
            const on = n === i;
            return (
              <article
                key={p.slug}
                className={on ? "pacc__item pacc__item--on" : "pacc__item"}
                role="tab"
                tabIndex={0}
                aria-selected={on}
                onMouseEnter={() => setI(n)}
                onFocus={() => setI(n)}
                onClick={() => setI(n)}
              >
                <img src={`/assets/${p.img}`} alt="" style={{ objectPosition: p.pos }} loading="lazy" />
                <span className="pacc__shade" />
                <span className="pacc__num">{String(n + 1).padStart(2, "0")}</span>
                <span className="pacc__rail" aria-hidden="true">
                  {p.name}
                </span>
                <div className="pacc__body">
                  <h3 className="pacc__name">{p.name}</h3>
                  <p className="pacc__lede">{p.lede}</p>
                  <ul className="pacc__chips">
                    {p.items.slice(0, 3).map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <Link href={`/programmes/${p.slug}`} className="pacc__more" tabIndex={on ? 0 : -1}>
                    Explore {p.name} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- count-up facts ---------- */
function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  const big = target > 999;

  useEffect(() => {
    const el = ref.current;
    if (!el || !m) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce || big) return setN(target);
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!m) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function ReachBand() {
  return (
    <section className="reach">
      <div className="wrap section-pad reach__inner">
        <Reveal className="reach__quote">
          <span className="eyebrow eyebrow--amber">Our reach</span>
          <p className="reach__text">
            Integrated humanitarian and development support for <em>vulnerable communities</em> across Northern Nigeria — one community at a time.
          </p>
          <Link href="/where-we-work" className="btn-amber">
            See where we work →
          </Link>
        </Reveal>
        <div className="reach__stats">
          {FACTS.map((f, n) => (
            <Reveal key={f.label} delay={n * 80} className="reach__stat">
              <span className="reach__big">
                <CountUp value={f.big} />
              </span>
              <span className="reach__label">{f.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- ways to help ---------- */
export function WaysHome() {
  const ways = WAYS.filter((w) => w.key !== "donate");
  return (
    <section>
      <div className="wrap section-pad stack-48">
        <div className="split-head">
          <div className="stack-16">
            <span className="eyebrow">Get involved</span>
            <h2 className="h-big">
              What does your support <span className="serif-it">change?</span>
            </h2>
          </div>
          <p className="field__lede">Every kind of help counts — your time, your expertise, your organisation or your gift.</p>
        </div>
        <div className="ways">
          {ways.map((w, n) => (
            <Reveal key={w.key} delay={n * 90}>
              <Link href={`/get-involved?way=${w.key}`} className="way-card">
                <img src={`/assets/${w.img}`} alt="" style={{ objectPosition: w.pos }} loading="lazy" />
                <span className="way-card__shade" />
                <span className="way-card__body">
                  <span className="way-card__title">{w.title}</span>
                  <span className="way-card__text">{w.text}</span>
                  <span className="way-card__go">Learn more →</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- gallery teaser ---------- */
export function GalleryStrip() {
  const photos = FIELD_PHOTOS.slice(0, 4);
  return (
    <section className="gstrip">
      <div className="wrap section-pad stack-48">
        <div className="split-head">
          <div className="stack-16">
            <span className="eyebrow">From the field</span>
            <h2 className="h-big">
              Our work, <span className="serif-it">in pictures.</span>
            </h2>
          </div>
          <Link href="/gallery" className="text-link">
            Open the gallery →
          </Link>
        </div>
        <div className="gstrip__grid">
          {photos.map((p, n) => (
            <Reveal key={p.img} delay={n * 70}>
              <Link href="/gallery" className="gstrip__item" aria-label={p.alt}>
                <img src={`/assets/${p.img}`} alt={p.alt} loading="lazy" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- closing call to action ---------- */
export function GiveBand() {
  return (
    <section className="giveband">
      <div className="wrap giveband__inner">
        <span className="eyebrow eyebrow--amber">Make a difference</span>
        <h2 className="h-big">
          One decision. <span className="serif-it">A lifetime of change.</span>
        </h2>
        <p>Your support is a direct investment in resilient, healthy and protected communities in Northern Nigeria.</p>
        <div className="hero__actions">
          <Link href="/donate" className="btn-amber">
            ♥ Donate now
          </Link>
          <Link href="/get-involved?way=partner" className="btn-ghost">
            Partner with us
          </Link>
          <Link href="/get-involved?way=volunteer" className="btn-link">
            Volunteer
          </Link>
        </div>
      </div>
    </section>
  );
}
