import type { Metadata } from "next";
import EmptyState from "@/components/EmptyState";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = {
  title: "News & Stories",
  description: "News, field reports and stories from AHDAI work in Northern Nigeria.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our highlight"
        title={
          <>
            Stories from <span className="serif-it">the field.</span>
          </>
        }
        lede="Field reports and stories from the communities we serve."
        img="field/team-group-3.jpg"
        pos="50% 60%"
        crumbs={[{ label: "Our highlight" }, { label: "News & Stories" }]}
      />
      <EmptyState
        title="No stories published yet"
        text="We will share field reports and stories here as programmes deliver. To receive updates, get in touch with our team."
        action={{ label: "Contact our team", href: "/contact" }}
      />
      <CtaBand />
    </>
  );
}
