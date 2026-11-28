import type { Metadata } from "next";
import EmptyState from "@/components/EmptyState";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = {
  title: "Careers",
  description: "Work with AHDAI: open roles, volunteering and internships.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Join us"
        title={
          <>
            Work with <span className="serif-it">AHDAI.</span>
          </>
        }
        lede="Help us deliver life-saving aid and lasting change."
        img="field/volunteer-rake.jpg"
        pos="40% 45%"
        crumbs={[{ label: "Join us" }, { label: "Careers" }]}
      />
      <EmptyState
        title="No open positions right now"
        text="We are not recruiting at the moment, but we welcome volunteers and partners. Get in touch to be considered for future roles."
        action={{ label: "Volunteer with us", href: "/get-involved?way=volunteer" }}
      />
      <CtaBand />
    </>
  );
}
