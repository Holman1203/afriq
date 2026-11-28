"use client";

import { useState } from "react";
import { REGIONS, TILES, type RegionKey } from "@/lib/data";

type Filter = RegionKey | "all";

const CHIPS: { key: Filter; label: string }[] = [{ key: "all", label: "All regions" }, ...REGIONS.map((r) => ({ key: r.key, label: r.name }))];

export default function WhereWeWork() {
  const [region, setRegion] = useState<Filter>("all");
  const shown = (r: RegionKey) => region === "all" || region === r;

  return (
    <section id="where">
      <div className="wrap section-pad where__inner">
        <div className="where__copy">
          <span className="eyebrow">Where we work</span>
          <h2 className="where__title">
            Eight states across <span className="serif-it">Northern Nigeria.</span>
          </h2>
          <p className="where__lede">Headquartered in Maiduguri, Borno State. Select a region to see where we operate.</p>
          <div className="pill-row">
            {CHIPS.map((c) => (
              <button key={c.key} type="button" className="pill" aria-pressed={region === c.key} onClick={() => setRegion(c.key)}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="region-list">
            {REGIONS.map((r) => (
              <div key={r.key} className="region-row" style={{ opacity: shown(r.key) ? 1 : 0.35 }}>
                <span className="region-row__name">{r.name}</span>
                <span className="region-row__states">{r.states}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="map-card">
          <div className="tile-grid" role="img" aria-label="Stylised tile map of Northern Nigeria showing AHDAI's eight operating states">
            {TILES.map((t) => {
              const lit = t.region !== null && shown(t.region);
              const cls = lit ? "tile tile--lit" : t.region ? "tile tile--op" : "tile";
              return (
                <div
                  key={t.abbr}
                  className={cls}
                  title={t.region ? `${t.name} — operating state` : t.name}
                  style={{ gridColumn: t.col, gridRow: t.row }}
                >
                  <span>{t.abbr}</span>
                  {t.abbr === "BO" && (
                    <span className="hq">
                      <span className="hq__pulse" />
                      <span className="hq__dot" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="legend">
            <span className="legend__item">
              <span className="legend__swatch" />
              Operating state
            </span>
            <span className="legend__item">
              <span className="legend__hq" />
              Head office, Maiduguri
            </span>
            <span className="legend__note">Stylised tile map, not to scale</span>
          </div>
        </div>
      </div>
    </section>
  );
}
