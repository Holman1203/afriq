import Link from "next/link";
import { FOOTER_LINKS, NAV_LINKS, ORG } from "@/lib/data";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__top">
          <div className="footer__org">
            <span className="footer__org-name">{ORG.name}</span>
            <span className="footer__reg">Reg. {ORG.reg} · Neutral · Nonpartisan · Woman-led</span>
          </div>
          <div className="footer__cols">
            <div className="footer__links">
              {[...NAV_LINKS, { label: "Get involved", href: "/get-involved" }].map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="footer__links">
              {FOOTER_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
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
          <span>Building Resilience community, Transforming Lives…</span>
        </div>
      </div>
    </footer>
  );
}
