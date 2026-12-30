import React from "react";
import { Portrait } from "./landingConfig";

export default function Overview() {
  return (
    <>
      <section
        id="studio"
        aria-labelledby="about-title"
        className="section is-paper"
      >
        <div className="container ab-grid">
          <div className="ab-left">
            <div className="eyebrow-row">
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
                <span>The platform</span>
              </span>
            </div>
            <ul role="list" className="ab-stats">
              <li className="ab-stats-li ab-stats-li-grid ab-stats-li-last">
                <strong className="ab-stats-strong ab-stats-strong-title">
                  03
                </strong>
                <span className="ab-stats-span ab-stats-span-note">
                  ways to control how NOVA acts
                </span>
              </li>
              <li className="ab-stats-li ab-stats-li-grid ab-stats-li-last">
                <strong className="ab-stats-strong ab-stats-strong-title">
                  04
                </strong>
                <span className="ab-stats-span ab-stats-span-note">
                  follow-up drafts per sequence
                </span>
              </li>
              <li className="ab-stats-li ab-stats-li-grid ab-stats-li-last">
                <strong className="ab-stats-strong ab-stats-strong-title">
                  05
                </strong>
                <span className="ab-stats-span ab-stats-span-note">
                  team roles for shared workspaces
                </span>
              </li>
            </ul>
            <div className="ab-foot">
              <span data-turn="" aria-hidden="true" className="star-mark">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 100 100"
                  className="star-mark-svg star-mark-svg-sized"
                >
                  <path
                    fill="currentColor"
                    d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                  ></path>
                </svg>
              </span>
              <figure data-px="" className="ab-portrait el-figure-x">
                <Portrait
                  person={2}
                  className="el-img el-img-cover el-img-portrait"
                />
                <span className="cap cap-in-ab-portrait">
                  <div className="cap-i cap-i-dot"></div>Marketing lead
                </span>
              </figure>
            </div>
          </div>
          <div className="ab-right">
            <h2 id="about-title" className="heading-2 title-in-ab-right">
              <span
                aria-hidden="true"
                className="lead-star lead-star-in-heading"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 100 100"
                  className="lead-star-svg lead-star-svg-sized"
                >
                  <path
                    fill="currentColor"
                    d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                  ></path>
                </svg>
              </span>
              One place to manage{" "}
              <span className="fade fade-in-heading">
                every sales conversation.
              </span>
            </h2>
            <p className="muted muted-in-ab-right">
              Bring prospect research, email campaigns and calls together. When
              a buyer replies, your team can see the conversation and decide who
              should follow up.
            </p>
            <ul role="list" className="ab-checks">
              <li className="ab-checks-li ab-checks-li-pill ab-checks-li-interactive">
                <span
                  aria-hidden="true"
                  className="ic ic-in-ab-checks ic-in-ab-checks-marker"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-checks"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                    >
                      <circle r="8" cy="13" cx="11"></circle>
                      <circle r="4" cy="13" cx="11"></circle>
                      <path d="m11 13 9-9M16.5 4H20v3.5"></path>
                    </g>
                  </svg>
                </span>
                Lead research
              </li>
              <li className="ab-checks-li ab-checks-li-pill ab-checks-li-interactive">
                <span
                  aria-hidden="true"
                  className="ic ic-in-ab-checks ic-in-ab-checks-marker"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-checks"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                    >
                      <path d="M4 4v16h16"></path>
                      <path d="m7.5 15 4-4.5 3 2.5L20 7"></path>
                      <path d="M16 7h4v4"></path>
                    </g>
                  </svg>
                </span>
                AI drafts
              </li>
              <li className="ab-checks-li ab-checks-li-pill ab-checks-li-interactive">
                <span
                  aria-hidden="true"
                  className="ic ic-in-ab-checks ic-in-ab-checks-marker"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-checks"
                  >
                    <path
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                      d="M3.5 4.5h17l-6.5 8v6l-4 2v-8z"
                    ></path>
                  </svg>
                </span>
                Calls
              </li>
              <li className="ab-checks-li ab-checks-li-pill ab-checks-li-interactive">
                <span
                  aria-hidden="true"
                  className="ic ic-in-ab-checks ic-in-ab-checks-marker"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-checks"
                  >
                    <g
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                    >
                      <circle r="3.3" cy="8.5" cx="9"></circle>
                      <path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"></path>
                      <circle r="2.6" cy="9.6" cx="16.8"></circle>
                      <path d="M16.5 14.2c2.7 0 4.6 1.9 4.6 4.8"></path>
                    </g>
                  </svg>
                </span>
                Analytics
              </li>
            </ul>
            <div className="ab-media">
              <figure
                data-px=""
                className="big el-figure-x big-in-ab-media big-in-ab-media-soft"
              >
                <img
                  src="/nova/overview.svg"
                  alt=""
                  className="el-img el-img-cover el-img-in-about"
                  loading="lazy"
                />
              </figure>
              <div className="ab-side">
                <figure
                  data-px=""
                  className="small el-figure-x big-in-ab-media small-in-ab-side"
                >
                  <Portrait
                    person={4}
                    className="el-img el-img-cover el-img-in-about"
                  />
                </figure>
                <a
                  href="#team"
                  aria-label="Meet the teams"
                  data-spin=""
                  className="badge-rot spin-badge ab-badge badge-rot-in-ab-side w-inline-block"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 200"
                    className="txt txt-in-badge-rot txt-in"
                  >
                    <defs>
                      <path
                        d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
                        id="ringAbout"
                      ></path>
                    </defs>
                    <text
                      style={{ fontSize: 19 }}
                      className="txt-text ring-text ring-text-tone ring-text-size"
                    >
                      <textPath
                        lengthAdjust="spacing"
                        textLength="496"
                        href="#ringAbout"
                      >
                        MEET YOUR TEAM ✦ NOVA AI ✦
                      </textPath>
                    </text>
                  </svg>
                  <span className="core core-in-badge-rot core-in-spin-badge core-in-ab-badge">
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
