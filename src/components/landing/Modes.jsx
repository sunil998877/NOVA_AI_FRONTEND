import React from "react";
import { appUrl } from "./landingConfig";

export default function Modes() {
  return (
    <>
      <section
        id="plans"
        aria-labelledby="plans-title"
        className="section is-light"
      >
        <div className="container">
          <div className="sec-head center">
            <span data-wf--eyebrow--variant="ink-star" className="eyebrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                className="eyebrow-svg eyebrow-svg-sized w-variant-caff8e71-f37c-04ce-070e-d5165cd68713"
              >
                <path
                  fill="currentColor"
                  d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                ></path>
              </svg>
              <span>Operating modes</span>
            </span>
            <h2 id="plans-title" className="heading-2 title-in-center">
              Your team sets{" "}
              <span className="fade fade-in-heading">the rules.</span>
            </h2>
          </div>
          <div className="plans">
            {" "}
            <article className="plan">
              <div className="top top-in-plan">
                <span className="tag tag-in-plan">Manual</span>
                <h3 className="heading-3 subtitle-in-plan">Human escalation</h3>
                <p className="for for-in-plan">
                  A rep takes over when a lead needs attention.
                </p>
              </div>
              <div className="price-arch price-arch-in-plan">
                <strong className="price-arch-strong price-arch-strong-title">
                  01
                </strong>
                <span className="price-arch-span price-arch-span-note">
                  Rep in control
                </span>
              </div>
              <ul role="list" className="plan-ul plan-ul-stack">
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Assign a representative
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Pause automatic outreach
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Review lead history
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Plan a callback
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="currentColor"
                      opacity=".14"
                    ></circle>
                    <path
                      d="m7.5 12.5 3 3 6-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <div>Send manually</div>
                </li>
              </ul>
              <div className="cta-row cta-row-in-plan">
                <div className="button-fill">
                  <a
                    data-wf--button--variant="ink"
                    href={appUrl + "/signup"}
                    className="btn w-inline-block"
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
                </div>
              </div>
            </article>
            <article className="plan feat">
              <div className="top top-in-plan">
                <span className="tag tag-in-plan tag-in-feat">
                  Review first
                </span>
                <h3 className="heading-3 subtitle-in-plan">AI recommended</h3>
                <p className="for for-in-plan for-in-feat">
                  NOVA suggests an action. Your team decides.
                </p>
              </div>
              <div className="price-arch price-arch-in-plan price-arch-in-feat">
                <strong className="price-arch-strong price-arch-strong-title">
                  02
                </strong>
                <span className="price-arch-span price-arch-span-note price-arch-span-ink">
                  Approval required
                </span>
              </div>
              <ul role="list" className="plan-ul plan-ul-stack plan-ul-lined">
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Review a suggested action
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Read the draft
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Check the lead timeline
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Approve or reject
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Track the decision
                </li>
              </ul>
              <div className="cta-row cta-row-in-plan">
                <div className="button-fill">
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
                </div>
              </div>
            </article>
            <article className="plan">
              <div className="top top-in-plan">
                <span className="tag tag-in-plan">Automatic</span>
                <h3 className="heading-3 subtitle-in-plan">Fully automated</h3>
                <p className="for for-in-plan">
                  NOVA acts within your rules and contact limits.
                </p>
              </div>
              <div className="price-arch price-arch-in-plan">
                <strong className="price-arch-strong price-arch-strong-title">
                  03
                </strong>
                <span className="price-arch-span price-arch-span-note">
                  Policy checks apply
                </span>
              </div>
              <ul role="list" className="plan-ul plan-ul-stack">
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Schedule outreach
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Check sending hours
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Respect opt-outs
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      opacity=".14"
                      fill="currentColor"
                      r="10"
                      cy="12"
                      cx="12"
                    ></circle>
                    <path
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      stroke="currentColor"
                      fill="none"
                      d="m7.5 12.5 3 3 6-7"
                    ></path>
                  </svg>
                  Pause on replies
                </li>
                <li className="plan-li plan-li-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plan-svg plan-svg-sized"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="currentColor"
                      opacity=".14"
                    ></circle>
                    <path
                      d="m7.5 12.5 3 3 6-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <div>Record outcomes</div>
                </li>
              </ul>
              <div className="cta-row cta-row-in-plan">
                <div className="button-fill">
                  <a
                    data-wf--button--variant="ink"
                    href={appUrl + "/signup"}
                    className="btn w-inline-block"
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
                </div>
              </div>
            </article>
          </div>
          <p className="plans-note">
            Workspace admins can manage automation in settings.{" "}
            <a href="#faq" className="plans-note-a w-inline-block">
              <u>Read the FAQ.</u>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
