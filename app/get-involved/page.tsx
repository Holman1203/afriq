import type { Metadata } from "next";
import GetInvolved from "@/components/GetInvolved";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Get involved",
  description: "Volunteer, partner, sponsor a programme, offer technical or in-kind support, or donate to AHDAI.",
};

const STEPS = [
  { title: "Choose how to help", text: "Volunteer, partner, sponsor a programme, give technical or in-kind support, or donate." },
  { title: "Get in touch", text: "Complete the volunteer application or contact our programme team directly." },
  { title: "We follow up", text: "A member of the AHDAI team will reply to discuss next steps with you." },
];

export default async function GetInvolvedPage({ searchParams }: { searchParams: Promise<{ way?: string }> }) {
  const { way } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title={
          <>
            Every hand <span className="serif-it">helps.</span>
          </>
        }
        lede="Whether you give your time, your expertise or your support, you help vulnerable families recover and rebuild."
        img="field/volunteers-team.jpg"
        pos="50% 45%"
        crumbs={[{ label: "Get involved" }]}
      />

      <GetInvolved key={way} initialWay={way} />

      <section className="band-dark">
        <div className="wrap section-pad stack-48">
          <div className="stack-16">
            <span className="eyebrow eyebrow--amber">How it works</span>
            <h2 className="h-big">
              Three <span className="serif-it">simple</span> steps.
            </h2>
          </div>
          <div className="card-grid card-grid--3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="dark-card">
                <span className="dark-card__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="dark-card__title">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
