import Link from "next/link";
import { FOOTER_LINKS, NAV_MENU, ORG } from "@/lib/data";

export default function SiteFooter() {
  const groups = NAV_MENU.filter((m) => m.children && m.label !== "What We Do");
  const programmes = NAV_MENU.find((m) => m.label === "What We Do")?.children ?? [];

  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__top">
          <div className="footer__org">
            <span className="footer__org-name">{ORG.name}</span>
            <span className="footer__reg">Reg. {ORG.reg} · Neutral · Nonpartisan · Woman-led</span>
            <address className="footer__addr">
              {ORG.address}
              <br />
              <a href={ORG.phone.href}>{ORG.phone.label}</a> · <a href={ORG.email.href}>{ORG.email.label}</a>
            </address>
            <Link href="/donate" className="nav__cta footer__donate">
              ♥ Donate now
            </Link>
          </div>
          <div className="footer__cols">
            <div className="footer__links">
              <span className="footer__heading">What we do</span>
              {programmes.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
            {groups.map((g) => (
              <div key={g.label} className="footer__links">
                <span className="footer__heading">{g.label}</span>
                {g.children!.map((l) => (
                  <Link key={l.href} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="footer__word" aria-hidden="true">
          AFRIQ<span className="dot">.</span>
        </div>
        <div className="footer__bottom">
          <span>
            © 2026 AHDAI · Child photos from Yobe State by Jalamcy2023 and Hajjare via{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Nursery_one_pupils.jpg" target="_blank" rel="noopener noreferrer">
              Wikimedia Commons
            </a>{" "}
            (CC BY-SA 4.0) · Map data:{" "}
            <a href="https://www.geoboundaries.org" target="_blank" rel="noopener noreferrer">
              geoBoundaries
            </a>{" "}
            (CC BY 4.0)
          </span>
          <span className="footer__legal">
            {FOOTER_LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
