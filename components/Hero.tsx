"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "@/lib/data";

const INTERVAL = 7000;

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchX = useRef<number | null>(null);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), INTERVAL);
  }, []);

  useEffect(() => {
    if (paused) {
      if (timer.current) clearInterval(timer.current);
      return;
    }
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start, paused]);

  const go = (i: number) => {
    setSlide((i + SLIDES.length) % SLIDES.length);
    if (!paused) start();
  };

  const cur = SLIDES[slide];

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(slide + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {SLIDES.map((s, i) => (
        <div key={s.img} className="hero__slide" style={{ opacity: i === slide ? 1 : 0 }} aria-hidden={i !== slide}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/assets/${s.img}`} alt={s.alt} style={{ objectPosition: s.pos }} fetchPriority={i === 0 ? "high" : "auto"} />
        </div>
      ))}
      <div className="hero__shade" />

      <div className="hero__inner">
        <div className="hero__copy" key={slide}>
          <div className="hero__tag">
            <span className="hero__tag-dot" />
            {cur.tag}
          </div>
          <h1 className="hero__title">
            {cur.title[0]}
            <br />
            <span className="serif-it">{cur.title[1]}</span>
            {cur.title[2]}
          </h1>
          <p className="hero__lede">{cur.text}</p>
          <div className="hero__actions">
            <Link href={cur.cta.href} className="btn-amber hero__btn">
              {cur.cta.label} <span aria-hidden="true">→</span>
            </Link>
            <Link href="/about" className="btn-ghost">
              About us
            </Link>
          </div>
        </div>

        <div className="hero__foot">
          <div className="hero__stat" key={`stat-${slide}`}>
            <span className="hero__stat-big">{cur.stat.big}</span>
            <span className="hero__stat-label">{cur.stat.label}</span>
          </div>
          <div className="hero__controls">
            <div className="hero__dots" role="tablist" aria-label="Choose slide">
              {SLIDES.map((s, i) => (
                <button key={s.img} type="button" role="tab" className="hero__dot" onClick={() => go(i)} aria-label={`Slide ${i + 1}: ${s.tag}`} aria-selected={i === slide}>
                  <span className="hero__track">
                    {i < slide && <span className="hero__track-done" />}
                    {i === slide && <span key={slide} className="hero__track-active" style={{ animationPlayState: paused ? "paused" : "running" }} />}
                  </span>
                </button>
              ))}
            </div>
            <div className="hero__arrows">
              <button type="button" className="hero__arrow" onClick={() => go(slide - 1)} aria-label="Previous slide">
                ←
              </button>
              <button type="button" className="hero__arrow" onClick={() => go(slide + 1)} aria-label="Next slide">
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <ol className="hero__rail" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <li key={s.img}>
            <button type="button" tabIndex={-1} className={i === slide ? "hero__rail-item hero__rail-item--on" : "hero__rail-item"} onClick={() => go(i)}>
              <span className="hero__rail-num">{String(i + 1).padStart(2, "0")}</span>
            </button>
          </li>
        ))}
      </ol>

      <a href="#programmes-home" className="hero__scroll" aria-label="Scroll to content">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}
