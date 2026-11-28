import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { ORG } from "@/lib/data";

export const metadata: Metadata = { title: "Safeguarding & PSEA" };

export default function SafeguardingPage() {
  return (
    <LegalPage
      eyebrow="Safeguarding & PSEA"
      path="/safeguarding"
      title={
        <>
          Safe from <span className="serif-it">harm.</span>
        </>
      }
      lede="Our commitment to protecting children and vulnerable adults, and to preventing sexual exploitation and abuse."
      sections={[
        {
          heading: "Our commitment",
          body: (
            <p>
              AHDAI works with children and vulnerable people affected by conflict and natural disasters. We have zero tolerance
              for abuse, exploitation or harm of any kind by our staff, volunteers, partners or anyone representing us.
            </p>
          ),
        },
        {
          heading: "Who this applies to",
          body: (
            <p>
              Everyone who works with or on behalf of AHDAI, including staff, board members, volunteers, consultants, contractors
              and partner organisations.
            </p>
          ),
        },
        {
          heading: "Prevention of sexual exploitation and abuse (PSEA)",
          body: (
            <ul>
              <li>Sexual exploitation and abuse are acts of gross misconduct and grounds for dismissal.</li>
              <li>Sexual activity with children (anyone under 18) is prohibited, regardless of the local age of consent.</li>
              <li>Exchanging money, employment, goods, assistance or services for sex is prohibited.</li>
              <li>Humanitarian assistance is never conditional on any form of favour.</li>
            </ul>
          ),
        },
        {
          heading: "Reporting a concern",
          body: (
            <p>
              If you have a concern about the safety or wellbeing of a child or vulnerable adult in connection with our work, please
              contact us in confidence at <a href={ORG.email.href}>{ORG.email.label}</a> or call{" "}
              <a href={ORG.phone.href}>{ORG.phone.label}</a>. You can also report directly to the Executive Director at{" "}
              <a href={ORG.director.email.href}>{ORG.director.email.label}</a>.
            </p>
          ),
        },
        {
          heading: "How we respond",
          body: (
            <p>
              Every report is taken seriously, handled confidentially and with a survivor-centred approach. People who raise a
              concern in good faith will be protected from retaliation.
            </p>
          ),
        },
      ]}
    />
  );
}
