"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { VOLUNTEER_STEPS, WAYS, type VField } from "@/lib/data";

const PERKS = [
  { title: "Real field experience", text: "Work alongside our team and communities across Northern Nigeria." },
  { title: "Flexible commitment", text: "Weekdays, weekends or full-time. In the field or remotely." },
  { title: "Make it count", text: "Your time supports health, nutrition, WASH, protection and education." },
];

const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  location: "Location",
  interests: "Interests",
  availability: "Availability",
  mode: "Prefers",
  experience: "Experience",
};

export default function GetInvolved({ initialWay = "volunteer" }: { initialWay?: string }) {
  const [wayKey, setWayKey] = useState(WAYS.some((w) => w.key === initialWay) ? initialWay : "volunteer");
  const [step, setStep] = useState(0);
  const [vol, setVol] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const way = WAYS.find((w) => w.key === wayKey)!;
  const last = VOLUNTEER_STEPS.length - 1;
  const cur = VOLUNTEER_STEPS[step];

  const set = (k: string, v: string) => setVol((s) => ({ ...s, [k]: v }));
  const toggleChip = (k: string, opt: string) => {
    const list = (vol[k] || "").split(", ").filter(Boolean);
    set(k, (list.includes(opt) ? list.filter((x) => x !== opt) : [...list, opt]).join(", "));
  };

  const goto = (n: number) => {
    setStep(n);
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const next = (e: FormEvent) => {
    e.preventDefault();
    // TODO: send the completed application to a backend once one exists.
    if (step < last) goto(step + 1);
    else setDone(true);
  };

  const reset = () => {
    setDone(false);
    setStep(0);
    setVol({});
  };

  const firstName = (vol.name || "").split(" ")[0] || "friend";

  const renderField = (f: VField) => {
    const val = vol[f.key] || "";
    if (f.type === "chips") {
      const picked = val.split(", ").filter(Boolean);
      return (
        <fieldset key={f.key} className="gi-field gi-field--wide gi-chips">
          <legend>{f.label}</legend>
          <div className="gi-chips__row">
            {f.options!.map((o) => (
              <button key={o} type="button" className={picked.includes(o) ? "gi-chip gi-chip--on" : "gi-chip"} aria-pressed={picked.includes(o)} onClick={() => toggleChip(f.key, o)}>
                {picked.includes(o) && <span aria-hidden="true">✓ </span>}
                {o}
              </button>
            ))}
          </div>
        </fieldset>
      );
    }
    return (
      <label key={f.key} className={f.wide ? "gi-field gi-field--wide" : "gi-field"}>
        <span className="gi-field__label">
          {f.label}
          {f.required && <b aria-hidden="true"> *</b>}
        </span>
        {f.type === "select" ? (
          <select className="gi-input" required={f.required} value={val} onChange={(e) => set(f.key, e.target.value)}>
            <option value="">Select…</option>
            {f.options!.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ) : f.type === "textarea" ? (
          <textarea className="gi-input gi-input--area" rows={4} placeholder={f.placeholder} value={val} onChange={(e) => set(f.key, e.target.value)} />
        ) : (
          <input className="gi-input" type={f.type} name={f.key} required={f.required} placeholder={f.placeholder} value={val} onChange={(e) => set(f.key, e.target.value)} />
        )}
      </label>
    );
  };

  return (
    <section id="involved">
      <div className="wrap section-pad gi">
        <div className="gi__head">
          <span className="eyebrow">Get involved</span>
          <h2 className="h-big">
            How would you like to <span className="serif-it">help?</span>
          </h2>
        </div>

        <div role="tablist" aria-label="Ways to get involved" className="gi-tabs">
          {WAYS.map((w) => (
            <button key={w.key} role="tab" type="button" aria-selected={wayKey === w.key} className="gi-tab" onClick={() => setWayKey(w.key)}>
              {w.title}
            </button>
          ))}
        </div>

        <div ref={cardRef} className="gi-card" role="tabpanel">
          <aside className="gi-side">
            <img src={`/assets/${way.img}`} alt="" style={{ objectPosition: way.pos }} />
            <div className="gi-side__shade" />
            <div className="gi-side__body">
              <span className="gi-side__tag">{way.title}</span>
              <h3 className="gi-side__title">{wayKey === "volunteer" ? "Give your time. Change a life." : way.heading ?? way.title}</h3>
              {wayKey === "volunteer" ? (
                <>
                  <ul className="gi-perks">
                    {PERKS.map((p) => (
                      <li key={p.title}>
                        <strong>{p.title}</strong>
                        <span>{p.text}</span>
                      </li>
                    ))}
                  </ul>
                  <ol className="gi-steps" aria-label="Application progress">
                    {VOLUNTEER_STEPS.map((s, i) => {
                      const state = done || i < step ? "done" : i === step ? "now" : "todo";
                      return (
                        <li key={s.title} className={`gi-steps__item gi-steps__item--${state}`} aria-current={state === "now" ? "step" : undefined}>
                          <span className="gi-steps__dot">{state === "done" ? "✓" : i + 1}</span>
                          {s.title}
                        </li>
                      );
                    })}
                  </ol>
                </>
              ) : (
                <p className="gi-side__text">{way.text}</p>
              )}
            </div>
          </aside>

          <div className="gi-main">
            {wayKey === "volunteer" ? (
              done ? (
                <div className="gi-done" role="status">
                  <span className="gi-done__tick" aria-hidden="true">
                    ✓
                  </span>
                  <h3 className="gi-done__title">Thank you, {firstName}.</h3>
                  <p>Your application has been received. A member of the AHDAI team will be in touch using the details you gave us.</p>
                  <div className="gi-actions">
                    <Link href="/programmes" className="btn-dark">
                      Explore our programmes
                    </Link>
                    <button type="button" className="btn-back" onClick={reset}>
                      Start another application
                    </button>
                  </div>
                </div>
              ) : (
                <form className="gi-form" onSubmit={next}>
                  <div className="gi-form__top">
                    <span className="gi-form__step">
                      Step {step + 1} of {last + 1}
                    </span>
                    <div className="gi-bars" aria-hidden="true">
                      {VOLUNTEER_STEPS.map((_, i) => (
                        <span key={i} className={i <= step ? "gi-bar gi-bar--on" : "gi-bar"} />
                      ))}
                    </div>
                  </div>
                  <div className="gi-form__intro" key={`h-${step}`}>
                    <h3 className="gi-form__title">{cur.title}</h3>
                    <p>{cur.sub}</p>
                  </div>

                  <div className="gi-grid" key={step}>
                    {cur.fields.map(renderField)}
                  </div>

                  {step === last && (
                    <>
                      <dl className="gi-review">
                        {Object.keys(LABELS)
                          .filter((k) => k !== "experience" && vol[k])
                          .map((k) => (
                            <div key={k}>
                              <dt>{LABELS[k]}</dt>
                              <dd>{vol[k]}</dd>
                            </div>
                          ))}
                      </dl>
                      <label className="gi-consent">
                        <input type="checkbox" required />
                        <span>
                          I consent to AHDAI storing and using these details to contact me about volunteering, as set out in the{" "}
                          <Link href="/privacy">privacy notice</Link>.
                        </span>
                      </label>
                    </>
                  )}

                  <div className="gi-actions">
                    {step > 0 && (
                      <button type="button" className="btn-back" onClick={() => goto(step - 1)}>
                        ← Back
                      </button>
                    )}
                    <button type="submit" className="btn-dark gi-submit">
                      {step === last ? "Submit application" : "Continue →"}
                    </button>
                  </div>
                </form>
              )
            ) : (
              <div className="gi-other">
                <span className="gi-form__step">{way.title}</span>
                <h3 className="gi-form__title">{way.heading ?? way.title}</h3>
                <p>{way.body ?? way.text}</p>
                <div className="gi-actions">
                  {way.ctaHref && (
                    <a href={way.ctaHref} className="btn-dark">
                      {way.cta}
                    </a>
                  )}
                  <Link href="/contact" className="btn-outline">
                    Send an enquiry
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
