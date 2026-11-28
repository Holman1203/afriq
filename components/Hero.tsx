"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "@/lib/data";

const INTERVAL = 6000;

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), INTERVAL);
  }, []);

  useEffect(() => {
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start]);

  const go = (i: number) => {
    setSlide(i);
    start();
  };

  return (
    <section className="hero">
      {SLIDES.map((s, i) => (
        <div key={s.img} className="hero__slide" style={{ opacity: i === slide ? 1 : 0 }} aria-hidden={i !== slide}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/assets/${s.img}`}
            alt={s.alt}
            style={{ objectPosition: s.pos }}
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        </div>
      ))}
      <div className="hero__shade" />

      <div className="hero__inner">
        <div className="hero__copy">
          <div className="hero__kicker">Building Resilience community, Transforming Lives…</div>
          <h1 className="hero__title">
            Life-saving aid now.
            <br />
            <span className="serif-it">Resilience</span> that lasts.
          </h1>
          <p className="hero__lede">
            AFRIQ Humanitarian and Development Aid Initiative (AHDAI) delivers life-saving humanitarian assistance and
            sustainable development interventions for vulnerable communities.
          </p>
          <div className="hero__actions">
            <a href="#partner" className="btn-cream">
              Partner with us
            </a>
            <a href="#involved" className="btn-ghost">
              Volunteer
            </a>
            <a href="#contact" className="btn-link">
              Contact us
            </a>
          </div>
        </div>

        <div className="hero__foot">
          <div className="hero__now">
            <span className="hero__now-label">Now showing</span>
            <span className="hero__now-caption" aria-live="polite">
              {SLIDES[slide].label}
            </span>
          </div>
          <div className="hero__dots">
            {SLIDES.map((s, i) => (
              <button
                key={s.img}
                type="button"
                className="hero__dot"
                onClick={() => go(i)}
                aria-label={s.label}
                aria-current={i === slide}
              >
                <span className="hero__track">
                  {i < slide && <span className="hero__track-done" />}
                  {i === slide && <span key={slide} className="hero__track-active" />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
