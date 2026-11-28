"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/data";

export default function SiteHeader() {
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = progressRef.current;
      if (!el) return;
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      el.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div ref={progressRef} className="progress" aria-hidden="true" />
      <header className="header">
        <div className="header__bar">
          <Link href="/" className="brand">
            <span className="brand__mark">
              <span className="brand__crop">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/afriq-logo.jpg" alt="AFRIQ logo" />
              </span>
            </span>
            <span className="brand__name">
              AFRIQ<span className="dot">.</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV_LINKS.map((n) => (
              <Link key={n.href} href={n.href} className="nav__link" aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
            <Link href="/get-involved" className="nav__cta">
              Get involved
            </Link>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className={open ? "burger burger--open" : "burger"} aria-hidden="true" />
            </button>
          </nav>
        </div>
        {open && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            {NAV_LINKS.map((n) => (
              <Link key={n.href} href={n.href} className="mobile-menu__link" aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
