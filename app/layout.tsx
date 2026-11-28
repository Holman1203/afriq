import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, Instrument_Serif } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: {
    default: "AFRIQ Humanitarian and Development Aid Initiative (AHDAI)",
    template: "%s · AHDAI",
  },
  description:
    "AHDAI delivers life-saving humanitarian assistance and sustainable development interventions for vulnerable communities in Northern Nigeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>
        <div className="shell">
          <SiteHeader />
          <main id="top">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
