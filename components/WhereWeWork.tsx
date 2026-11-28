"use client";

import { useState } from "react";
import { HQ, OPERATING_STATES, REGIONS, type RegionKey } from "@/lib/data";
import { NG_MAP } from "@/lib/nigeria-map";

type Filter = RegionKey | "all";

const CHIPS: { key: Filter; label: string }[] = [{ key: "all", label: "All regions" }, ...REGIONS.map((r) => ({ key: r.key, label: r.name }))];

const project = (lon: number, lat: number): [number, number] => [(lon * NG_MAP.k - NG_MAP.minX) * NG_MAP.s, (-lat - NG_MAP.minY) * NG_MAP.s];

const opByMapName = (mapName: string) => OPERATING_STATES.find((o) => mapName === o.name);

const centroidOf = (name: string): [number, number] => {
  const s = NG_MAP.states.find((st) => st.name === name);
  return s ? [s.cx, s.cy] : [0, 0];
};

const PINS = OPERATING_STATES.map((o) => {
  const [x, y] = o.lon !== undefined && o.lat !== undefined ? project(o.lon, o.lat) : centroidOf(o.name);
  return { ...o, x, y };
});
const [HQ_X, HQ_Y] = project(HQ.lon, HQ.lat);

export default function WhereWeWork() {
  const [region, setRegion] = useState<Filter>("all");
  const [hover, setHover] = useState<string | null>(null);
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
          <svg
            className="ngmap"
            viewBox={`0 0 ${NG_MAP.width} ${NG_MAP.height}`}
            role="img"
            aria-label="Map of Nigeria with pins on the eight states where AHDAI operates and the head office in Maiduguri"
          >
            <g>
              {NG_MAP.states.map((st) => {
                const op = opByMapName(st.name);
                const lit = op ? shown(op.region) : false;
                const cls = lit ? "ngmap__state ngmap__state--lit" : op ? "ngmap__state ngmap__state--op" : "ngmap__state";
                return (
                  <path
                    key={st.name}
                    d={st.d}
                    className={cls}
                    onMouseEnter={() => setHover(st.name)}
                    onMouseLeave={() => setHover(null)}
                  >
                    <title>{op ? `${op.label} — operating state` : st.name}</title>
                  </path>
                );
              })}
            </g>

            {PINS.map((p) => {
              const on = shown(p.region);
              const isHover = hover === p.name;
              return (
                <g key={p.name} className="ngpin" style={{ opacity: on ? 1 : 0.25 }} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(1.35)`}>
                  {on && <circle className="ngpin__pulse" r="9" />}
                  <path className="ngpin__body" d="M0 0C-9-10-10-14-10-19a10 10 0 0 1 20 0c0 5-1 9-10 19Z" transform="translate(0 0)" />
                  <circle className="ngpin__eye" cy="-19" r="3.6" />
                  <text className={isHover ? "ngpin__label ngpin__label--on" : "ngpin__label"} y="15" textAnchor="middle">
                    {p.label}
                  </text>
                </g>
              );
            })}

            <g className="ngpin ngpin--hq" transform={`translate(${HQ_X.toFixed(1)} ${HQ_Y.toFixed(1)}) scale(1.35)`}>
              <circle className="ngpin__pulse ngpin__pulse--hq" r="12" />
              <circle className="ngpin__hqdot" r="6.5" />
              <text className="ngpin__label ngpin__label--hq" y="-14" textAnchor="middle">
                HQ · Maiduguri
              </text>
            </g>
          </svg>

          <div className="legend">
            <span className="legend__item">
              <span className="legend__swatch" />
              Operating state
            </span>
            <span className="legend__item">
              <span className="legend__pin" />
              Live location
            </span>
            <span className="legend__item">
              <span className="legend__hq" />
              Head office, Maiduguri
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
