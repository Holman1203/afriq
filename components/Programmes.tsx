"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { PROGRAMMES } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Programmes() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = PROGRAMMES[active];
  const count = PROGRAMMES.length;

  const move = (next: number) => {
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      move((active + 1) % count);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      move((active + count - 1) % count);
    }
  };

  return (
    <section id="programmes" className="programmes">
      <div className="wrap section-pad programmes__inner">
        <div className="programmes__head">
          <div className="stack-16">
            <span className="eyebrow eyebrow--amber">Programmes</span>
            <h2 className="h-big">
              Six sectors.
              <br />
              <span className="serif-it">One</span> community.
            </h2>
          </div>
          <p className="programmes__hint">Choose a sector to explore the work. Use the arrow keys to move between them.</p>
        </div>

        <div className="programmes__grid">
          <div role="tablist" aria-label="Programme sectors" aria-orientation="vertical" className="prog-list" onKeyDown={onKeyDown}>
            {PROGRAMMES.map((p, i) => (
              <button
                key={p.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`prog-tab-${i}`}
                aria-controls="prog-panel"
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                className="prog-row"
                onClick={() => setActive(i)}
              >
                <span className="prog-row__num">{pad(i + 1)}</span>
                <span className="prog-row__name">{p.name}</span>
                <span className="prog-row__arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="prog-panel" id="prog-panel" role="tabpanel" aria-labelledby={`prog-tab-${active}`}>
            {PROGRAMMES.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.name}
                src={`/assets/${p.img}`}
                alt={i === active ? p.name : ""}
                className="prog-panel__img"
                loading="lazy"
                style={{
                  objectPosition: p.pos,
                  opacity: i === active ? 1 : 0,
                  transform: `scale(${i === active ? 1 : 1.06})`,
                }}
              />
            ))}
            <div className="prog-panel__shade" />
            <div className="prog-panel__body">
              <span className="prog-panel__num">
                {pad(active + 1)} / {pad(count)}
              </span>
              <span className="prog-panel__name">{cur.name}</span>
              <p className="prog-panel__lede">{cur.lede}</p>
              <div className="chips">
                {cur.items.map((it) => (
                  <span key={it} className="glass-chip">
                    {it}
                  </span>
                ))}
              </div>
              <Link href={`/programmes/${cur.slug}`} className="text-link text-link--amber">
                Explore {cur.name} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
