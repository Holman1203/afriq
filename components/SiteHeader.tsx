"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_MENU, type NavItem } from "@/lib/data";

const stripHash = (href: string) => href.split("#")[0] || "/";

function Caret() {
  return (
    <svg className="nav__caret" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M2 3.5 5 6.5 8 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const progressRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = progressRef.current;
      const h = document.documentElement;
      if (el) el.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
      setScrolled(h.scrollTop > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (item: NavItem) => {
    if (item.href) return item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");
    return (item.children ?? []).some((c) => {
      const base = stripHash(c.href);
      return pathname === base || (base !== "/" && pathname.startsWith(base + "/"));
    });
  };

  const hoverOpen = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const hoverClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <>
      <div ref={progressRef} className="progress" aria-hidden="true" />
      <header className={scrolled ? "header header--scrolled" : "header"}>
        <div className="header__bar">
          <Link href="/" className="brand" aria-label="AFRIQ — home">
            <span className="brand__mark">
              <span className="brand__crop">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/afriq-logo.jpg" alt="" />
              </span>
            </span>
            <span className="brand__name">
              <span>
                AFRIQ<span className="dot">.</span>
              </span>
              <small>Humanitarian &amp; Development Aid Initiative</small>
            </span>
          </Link>

          <nav ref={barRef} className="nav" aria-label="Main">
            {NAV_MENU.map((item) => {
              const active = isActive(item);
              if (!item.children) {
                return (
                  <Link key={item.label} href={item.href!} className="nav__link" aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                );
              }
              const open = openMenu === item.label;
              const wide = item.children.length > 6;
              return (
                <div
                  key={item.label}
                  className="nav__item"
                  onMouseEnter={() => hoverOpen(item.label)}
                  onMouseLeave={hoverClose}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu((m) => (m === item.label ? null : m));
                  }}
                >
                  <button
                    type="button"
                    className="nav__link nav__trigger"
                    aria-expanded={open}
                    aria-haspopup="true"
                    aria-current={active ? "true" : undefined}
                    onClick={() => setOpenMenu(open ? null : item.label)}
                  >
                    {item.label}
                    <Caret />
                  </button>
                  <div className={wide ? "dropdown dropdown--wide" : "dropdown"} data-open={open} role="menu">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="dropdown__link" role="menuitem" tabIndex={open ? 0 : -1}>
                        <span className="dropdown__label">{c.label}</span>
                        {c.desc && <span className="dropdown__desc">{c.desc}</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="header__actions">
            <Link href="/donate" className="nav__cta">
              <span aria-hidden="true">♥</span> Donate now
            </Link>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <span className={mobileOpen ? "burger burger--open" : "burger"} aria-hidden="true" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            {NAV_MENU.map((item) =>
              item.children ? (
                <div key={item.label} className="mobile-menu__group">
                  <button
                    type="button"
                    className="mobile-menu__link mobile-menu__trigger"
                    aria-expanded={openMobileGroup === item.label}
                    onClick={() => setOpenMobileGroup(openMobileGroup === item.label ? null : item.label)}
                  >
                    {item.label}
                    <Caret />
                  </button>
                  {openMobileGroup === item.label && (
                    <div className="mobile-menu__sub">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} className="mobile-menu__sublink">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.label} href={item.href!} className="mobile-menu__link" aria-current={isActive(item) ? "page" : undefined}>
                  {item.label}
                </Link>
              ),
            )}
            <Link href="/donate" className="nav__cta mobile-menu__cta">
              ♥ Donate now
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
