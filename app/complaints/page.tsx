import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { ORG } from "@/lib/data";

export const metadata: Metadata = { title: "Complaints & feedback" };

export default function ComplaintsPage() {
  return (
    <LegalPage
      eyebrow="Complaints & feedback"
      path="/complaints"
      title={
        <>
          Tell us how <span className="serif-it">we&apos;re doing.</span>
        </>
      }
      lede="Your feedback helps us stay accountable to the communities we serve, our partners and our supporters."
      sections={[
        {
          heading: "Who can give feedback",
          body: (
            <p>
              Anyone can share a compliment, suggestion or complaint about our work: community members, people receiving assistance,
              partners, volunteers, donors and members of the public.
            </p>
          ),
        },
        {
          heading: "How to reach us",
          body: (
            <ul>
              <li>
                Email: <a href={ORG.email.href}>{ORG.email.label}</a>
              </li>
              <li>
                Phone: <a href={ORG.phone.href}>{ORG.phone.label}</a>
              </li>
              <li>In person: {ORG.address}</li>
              <li>
                Online: use the <Link href="/contact">enquiry form</Link> on our contact page.
              </li>
            </ul>
          ),
        },
        {
          heading: "What happens next",
          body: (
            <p>
              We will acknowledge your feedback, look into it fairly and confidentially, and let you know the outcome where you have
              given us a way to contact you.
            </p>
          ),
        },
        {
          heading: "Safeguarding concerns",
          body: (
            <p>
              If your complaint involves the abuse, exploitation or harm of a child or vulnerable adult, please follow our{" "}
              <Link href="/safeguarding">safeguarding and PSEA reporting process</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
