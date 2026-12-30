import React from "react";
import { appUrl, Portrait } from "./landingConfig";

export default function Contact() {
  return (
    <>
      <section id="contact" aria-labelledby="cta-title" className="cta">
        <figure
          aria-hidden="true"
          data-px=""
          className="float a el-figure-x float-in-cta float-in-cta-left"
        >
          <Portrait person={3} className="el-img el-img-cover" />
        </figure>
        <figure
          aria-hidden="true"
          data-px=""
          className="float b el-figure-x float-in-cta float-in-cta-right"
        >
          <Portrait person={2} className="el-img el-img-cover" />
        </figure>
        <a
          href={appUrl + "/signup"}
          aria-label="Create account"
          className="badge-rot badge-rot-in-cta w-inline-block"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="txt txt-in-badge-rot"
          >
            <defs>
              <path
                d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
                id="ringCta"
              ></path>
            </defs>
            <text
              style={{ fontSize: 19 }}
              className="txt-text ring-text ring-text-size"
            >
              <textPath lengthAdjust="spacing" textLength="496" href="#ringCta">
                NOVA AI ✦ GET STARTED ✦ NOVA AI ✦
              </textPath>
            </text>
          </svg>
          <span className="core core-in-badge-rot core-in-badge-ink">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="core-svg core-svg-sized"
            >
              <path
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
                d="M6 18 18 6M8 6h10v10"
              ></path>
            </svg>
          </span>
        </a>
        <div className="container">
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
            <span>Ready to start?</span>
          </span>
          <h2 id="cta-title" className="display display-in-cta">
            Try NOVA.
          </h2>
          <div className="actions actions-in-cta">
            <a href={appUrl + "/login"} className="mail">
              Log in to NOVA AI
            </a>
            <a
              data-wf--button--variant="ink"
              href={appUrl + "/signup"}
              className="btn w-inline-block"
            >
              <div aria-hidden="true" className="sig"></div>
              <span className="label label-in-btn">
                <span className="label-span label-span-smooth">
                  Create an account
                </span>
                <span
                  aria-hidden="true"
                  className="label-span label-span-smooth label-span-next"
                >
                  Create an account
                </span>
              </span>
            </a>
          </div>
          <p className="slots slots-in-cta">
            Sign up with your work email or Google account.
          </p>
        </div>
      </section>
    </>
  );
}
