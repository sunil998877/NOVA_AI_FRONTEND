import React from "react";

export default function Belief() {
  return (
    <>
      <section id="belief" aria-labelledby="flare-title" className="nova-approach">
        <div className="flare-stage">
          <div aria-hidden="true" className="nova-fill"></div>
          <div className="nova-eyebrow">
            <span data-wf--eyebrow--variant="neon-star" className="eyebrow">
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
              <span>Our approach</span>
            </span>
          </div>
          <p id="flare-title" className="nova-words">
            <span>Every reply deserves a </span>
            <span className="hl hl-in-nova-words">next step.</span>
            <span> Let NOVA handle the routine work so your team can </span>
            <span className="hl hl-in-nova-words">listen closely</span>
            <span> and respond in context.</span>
          </p>
          <div aria-hidden="true" className="nova-star">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100 100"
              className="nova-star-svg nova-star-svg-sized"
            >
              <path
                fill="url(#nova-accent) currentColor"
                d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
              ></path>
            </svg>
          </div>
          <div className="nova-end">
            <h2 className="display display-in-nova-end">
              <span>Find.</span>
              <br />
              <span className="display-span display-span-outline">Engage.</span>
              <br />
              <span>Follow up.</span>
            </h2>
            <p className="nova-end-p nova-end-p-text">
              An email, a phone call or a pause. The right move depends on the
              reply.
            </p>
            <a
              data-wf--button--variant="ink"
              href="#work"
              className="btn w-inline-block"
            >
              <div aria-hidden="true" className="sig"></div>
              <span className="label label-in-btn">
                <span className="label-span label-span-smooth">
                  Explore the tools
                </span>
                <span
                  aria-hidden="true"
                  className="label-span label-span-smooth label-span-next"
                >
                  Explore the tools
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
