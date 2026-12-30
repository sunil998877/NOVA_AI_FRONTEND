import React from "react";
import { appUrl } from "./landingConfig";

export default function FAQ() {
  return (
    <>
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="section is-paper"
      >
        <div className="container">
          <div className="sec-head">
            <span
              data-wf--eyebrow--variant="section-ink-star"
              className="eyebrow w-variant-fc347c68-f2c9-d45a-846a-f9e2a1c0ccaa"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                className="eyebrow-svg eyebrow-svg-sized w-variant-fc347c68-f2c9-d45a-846a-f9e2a1c0ccaa"
              >
                <path
                  fill="currentColor"
                  d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                ></path>
              </svg>
              <span>Questions</span>
            </span>
            <div>
              <h2 id="faq-title" className="heading-2">
                Before you{" "}
                <span className="fade fade-in-heading">get started.</span>
              </h2>
            </div>
          </div>
          <div className="faq">
            <div data-px="" className="faq-photo el-figure-x">
              <img
                src="/nova/overview.svg"
                alt=""
                className="el-img el-img-cover el-img-in-faq"
                loading="lazy"
              />
              <span className="cap cap-in-faq-photo">
                <div className="cap-i cap-i-dot"></div>Sample workspace
              </span>
            </div>
            <div className="qa-list">
              <div className="qa is-open">
                <div
                  aria-expanded="true"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q n-open">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized n-svg-open"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>What does NOVA AI do?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q pm-open">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a qa-a-open">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      NOVA brings lead research, email campaigns, phone calls
                      and meetings into a shared sales workspace.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>Can I approve messages before they go out?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      Yes. Choose AI Recommended mode to review proposed actions
                      before NOVA sends them.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>Can I bring my own leads?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      Yes. Import a CSV, map its columns to contact fields and
                      review your leads before starting outreach.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>What happens when a lead replies?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      NOVA can pause a follow-up sequence and flag replies for
                      review. Meeting and callback requests can go to your team.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>Do calls and meetings need extra setup?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      Yes. An admin needs to connect the relevant providers.
                      Calling uses Plivo, and scheduling supports Google
                      Calendar and Zoom.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa-more">
                <a
                  href={appUrl + "/login"}
                  className="call-line"
                >
                  <span className="ic ic-in-call-line">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="ic-svg ic-svg-in-call-line"
                    >
                      <path
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        stroke="currentColor"
                        fill="none"
                        d="M6.6 3h3l1.6 4.4-2 1.4a12 12 0 0 0 6 6l1.4-2L21 14.4v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3z"
                      ></path>
                    </svg>
                  </span>
                  <span>
                    <strong className="call-line-strong call-line-strong-text">
                      Already have an account?
                    </strong>
                    <small className="call-line-small call-line-small-note">
                      Sign in to your workspace
                    </small>
                  </span>
                </a>
                <a
                  data-wf--button--variant="ink"
                  href={appUrl + "/login"}
                  className="btn w-inline-block"
                >
                  <div aria-hidden="true" className="sig"></div>
                  <span className="label label-in-btn">
                    <span className="label-span label-span-smooth">
                      Log in
                    </span>
                    <span
                      aria-hidden="true"
                      className="label-span label-span-smooth label-span-next"
                    >
                      Log in
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
