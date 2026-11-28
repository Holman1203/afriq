import type { Metadata } from "next";
import EmptyState from "@/components/EmptyState";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = {
  title: "Publications",
  description: "Reports, policies and publications from AHDAI.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our highlight"
        title={
          <>
            Reports & <span className="serif-it">publications.</span>
          </>
        }
        lede="Reports, policies and resources from AHDAI."
        img="field/cleanup-site.jpg"
        pos="50% 55%"
        crumbs={[{ label: "Our highlight" }, { label: "Publications" }]}
      />
      <EmptyState
        title="Publications coming soon"
        text="Our reports will be listed here. In the meantime, read our safeguarding, privacy and complaints policies."
        action={{ label: "Read our policies", href: "/safeguarding" }}
      />
      <CtaBand />
    </>
  );
}
