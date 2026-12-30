import React from "react";
import { appUrl } from "./landingConfig";

export default function Process() {
  return (
    <>
      <section
        id="process"
        aria-labelledby="process-title"
        className="section is-dark crosshatch"
      >
        <div className="container">
          <div className="sec-head">
            <span
              data-wf--eyebrow--variant="section-neon-star"
              className="eyebrow w-variant-c0949ee6-676c-2db1-000e-334bff63c5c7"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                className="eyebrow-svg eyebrow-svg-sized"
              >
                <path
                  fill="currentColor"
                  d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                ></path>
              </svg>
              <span>How it works</span>
              <span className="n n-in-eyebrow">/ 04</span>
            </span>
            <div>
              <h2 id="process-title" className="heading-2">
                From a lead to a meeting{" "}
                <span className="fade fade-in-heading fade-dark">
                  in four steps.
                </span>
              </h2>
            </div>
          </div>
          <div className="steps">
            <svg
              aria-hidden="true"
              viewBox="0 0 1560 468"
              preserveAspectRatio="none"
              className="process-curve"
            >
              <path
                strokeLinecap="round"
                strokeWidth="1.5"
                strokeOpacity=".55"
                d="M0.0 23.8 C63.5 30.2 261.7 46.3 381.0 62.0 C500.3 77.7 604.3 99.3 716.0 118.0 C827.7 136.7 939.3 155.3 1051.0 174.0 C1162.7 192.7 1301.2 217.8 1386.0 230.0 C1470.8 242.2 1531.0 244.5 1560.0 247.5"
                vectorEffect="non-scaling-stroke"
                className="process-line"
              ></path>
            </svg>
            <article className="step fx step-stair">
              <span className="num num-in-step">01</span>
              <h3 className="heading-3 subtitle-in-step">Find</h3>
              <span className="wk wk-in-step">Prospecting</span>
              <p className="step-p step-p-note">
                Choose the companies you want to reach.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Target audience
                </li>
                <li className="step-li step-li-marker step-li-row">
                  Lead import
                </li>
              </ul>
            </article>
            <article className="step fx step-in-steps step-stair step-stair-deep">
              <span className="num num-in-step">02</span>
              <h3 className="heading-3 subtitle-in-step">Write</h3>
              <span className="wk wk-in-step">Message Crafter</span>
              <p className="step-p step-p-note">
                Give NOVA your offer and review the draft.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Subject line
                </li>
                <li className="step-li step-li-marker step-li-row">
                  Personal copy
                </li>
              </ul>
            </article>
            <article className="step fx step-second step-stair">
              <span className="num num-in-step">03</span>
              <h3 className="heading-3 subtitle-in-step">Send</h3>
              <span className="wk wk-in-step">Campaigns</span>
              <p className="step-p step-p-note">
                Pick a mailbox, a list and a send time.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Email sequence
                </li>
                <li className="step-li step-li-marker step-li-row">
                  Follow-ups
                </li>
              </ul>
            </article>
            <article className="step fx step-third step-stair step-stair-deep">
              <span className="num num-in-step">04</span>
              <h3 className="heading-3 subtitle-in-step">Respond</h3>
              <span className="wk wk-in-step">Reply queue</span>
              <p className="step-p step-p-note">
                Answer questions or arrange a demo.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Call requests
                </li>
                <li className="step-li step-li-marker step-li-row">Meetings</li>
              </ul>
            </article>
          </div>
          <div className="process-foot">
            <a
              data-wf--button--variant="neon"
              href={appUrl + "/signup"}
              className="btn w-variant-2d0d1c72-56bb-6b48-4f32-e0df51790ce7 w-inline-block"
            >
              <div aria-hidden="true" className="sig"></div>
              <span className="label label-in-btn">
                <span className="label-span label-span-smooth">
                  Get started
                </span>
                <span
                  aria-hidden="true"
                  className="label-span label-span-smooth label-span-next"
                >
                  Get started
                </span>
              </span>
            </a>
            <p className="process-foot-p process-foot-p-muted">
              Review each step in your workspace. You choose when NOVA can act
              and when your team takes over.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
