import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import { Leadership } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact AHDAI at our head office in Maiduguri, Borno State, by phone or by email.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            We&apos;d love to <span className="serif-it">hear from you.</span>
          </>
        }
        lede="Questions about partnership, sponsorship, in-kind support, volunteering or the media? Reach our team below."
        crumbs={[{ label: "Contact" }]}
      />
      <Contact />
      <div className="spacer" />
      <Leadership />
      <div className="spacer" />
    </>
  );
}
