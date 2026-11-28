import type { Metadata } from "next";
import EmptyState from "@/components/EmptyState";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past AHDAI events.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our highlight"
        title={
          <>
            Events & <span className="serif-it">gatherings.</span>
          </>
        }
        lede="Trainings, community activities and partner meetings."
        img="field/team-group.jpg"
        pos="50% 62%"
        crumbs={[{ label: "Our highlight" }, { label: "Events" }]}
      />
      <EmptyState
        title="No events scheduled"
        text="There are no upcoming events at the moment. Check back soon, or contact us to ask about partnership activities."
        action={{ label: "Contact our team", href: "/contact" }}
      />
      <CtaBand />
    </>
  );
}
