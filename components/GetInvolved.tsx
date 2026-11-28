"use client";

import { useState, type FormEvent } from "react";
import { VOLUNTEER_STEPS, WAYS } from "@/lib/data";

export default function GetInvolved({ initialWay = "volunteer" }: { initialWay?: string }) {
  const [wayKey, setWayKey] = useState(WAYS.some((w) => w.key === initialWay) ? initialWay : "volunteer");
  const [step, setStep] = useState(0);
  const [vol, setVol] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const way = WAYS.find((w) => w.key === wayKey)!;
  const last = VOLUNTEER_STEPS.length - 1;

  const next = (e: FormEvent) => {
    e.preventDefault();
    // TODO: send the completed application to a backend once one exists.
    if (step < last) setStep(step + 1);
    else setDone(true);
  };

  const reset = () => {
    setDone(false);
    setStep(0);
    setVol({});
  };

  const firstName = (vol.name || "").split(" ")[0] || "friend";

  return (
    <section id="involved">
      <div className="wrap section-pad involved__inner">
        <div className="involved__head">
          <span className="eyebrow">Get involved</span>
          <h2 className="h-big">
            How would you like to <span className="serif-it">help?</span>
          </h2>
        </div>

        <div role="tablist" aria-label="Ways to get involved" className="pill-row">
          {WAYS.map((w) => (
            <button
              key={w.key}
              role="tab"
              aria-selected={wayKey === w.key}
              aria-controls="partner"
              className="pill"
              onClick={() => setWayKey(w.key)}
            >
              {w.title}
            </button>
          ))}
        </div>

        <div id="partner" className="involved__card" role="tabpanel">
          <div className="involved__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/assets/${way.img}`} alt="" style={{ objectPosition: way.pos }} />
            <div className="involved__caption">
              <span className="involved__caption-title">{way.title}</span>
              <span className="involved__caption-text">{way.text}</span>
            </div>
          </div>

          <div className="involved__panel">
            {wayKey === "volunteer" ? (
              <div className="stack-22">
                <div className="vol-head">
                  <h3 className="h3">Volunteer application</h3>
                  <span className="vol-step">{done ? "Complete" : `Step ${step + 1} of ${last + 1}`}</span>
                </div>
                <div className="step-bars" aria-hidden="true">
                  {VOLUNTEER_STEPS.map((_, i) => (
                    <span key={i} className={done || i <= step ? "step-bar step-bar--on" : "step-bar"} />
                  ))}
                </div>

                {done ? (
                  <div className="thanks" role="status">
                    <span className="thanks__title">Thank you, {firstName}.</span>
                    <span className="thanks__text">
                      Your application has been received. A member of the AHDAI team will be in touch.
                    </span>
                    <button type="button" className="thanks__again" onClick={reset}>
                      Start a new application
                    </button>
                  </div>
                ) : (
                  <form className="vol-form" onSubmit={next}>
                    <div className="field-grid" key={step}>
                      {VOLUNTEER_STEPS[step].map((f) => (
                        <label key={f.key} className="field">
                          {f.label}
                          <input
                            className="input"
                            name={f.key}
                            type={f.type}
                            required={f.required}
                            placeholder={f.placeholder}
                            value={vol[f.key] || ""}
                            onChange={(e) => {
                              const v = e.target.value;
                              setVol((s) => ({ ...s, [f.key]: v }));
                            }}
                          />
                        </label>
                      ))}
                    </div>
                    {step === last && (
                      <label className="consent">
                        <input type="checkbox" required />I consent to AHDAI storing and using these details to contact
                        me about volunteering, as set out in the privacy notice.
                      </label>
                    )}
                    <div className="form-actions">
                      {step > 0 && (
                        <button type="button" className="btn-back" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                          Back
                        </button>
                      )}
                      <button type="submit" className="btn-dark">
                        {step === last ? "Submit application" : "Continue"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="other-way">
                <h3 className="h3">{way.heading}</h3>
                <p>{way.body}</p>
                <div className="pill-row" style={{ gap: 10 }}>
                  <a href={way.ctaHref} className="btn-dark">
                    {way.cta}
                  </a>
                  <a href="/contact" className="btn-soft">
                    Send an enquiry
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
