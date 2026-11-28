import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { ORG } from "@/lib/data";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy policy"
      path="/privacy"
      title={
        <>
          Your data, <span className="serif-it">respected.</span>
        </>
      }
      lede="How AHDAI collects, uses and protects the personal information you share through this website."
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              This website is operated by {ORG.name} ({ORG.short}), registration number {ORG.reg}, {ORG.address}
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <>
              <p>We only collect the information you choose to give us through our forms:</p>
              <ul>
                <li>
                  <strong>Contact form:</strong> your name, email address, the topic you select and your message.
                </li>
                <li>
                  <strong>Volunteer application:</strong> your full name, email, phone number, location, skills or area of interest,
                  availability and relevant experience.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To reply to your enquiry.</li>
              <li>To assess and follow up on your volunteer application.</li>
              <li>To discuss partnership, sponsorship or support you have offered.</li>
            </ul>
          ),
        },
        {
          heading: "Consent and sharing",
          body: (
            <p>
              We process volunteer details with your consent, which you give when submitting the application. We do not sell your
              information or share it with third parties for marketing.
            </p>
          ),
        },
        {
          heading: "How we protect and keep it",
          body: (
            <p>
              Access to your information is limited to authorised AHDAI staff. We keep it only for as long as needed for the purpose
              it was collected, after which it is securely deleted.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent, at any
              time by emailing <a href={ORG.email.href}>{ORG.email.label}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
