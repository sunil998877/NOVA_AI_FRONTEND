import React from "react";
import { Portrait } from "./landingConfig";

export default function Replies() {
  return (
    <>
      <section
        id="voices"
        aria-labelledby="voices-title"
        className="section is-light"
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
              <span>Sample replies</span>
              <span className="n n-in-eyebrow">/ 03</span>
            </span>
            <div>
              <h2 id="voices-title" className="heading-2">
                What happens{" "}
                <span className="fade fade-in-heading">
                  when a buyer replies?
                </span>
              </h2>
            </div>
          </div>
          <div className="vo-unit">
            <div data-px="" className="vo-photo el-figure-x">
              <div data-voice="v1" className="ph ph-in-vo-photo is-vo-ph-on">
                <Portrait
                  person={1}
                  className="el-img el-img-cover el-img-in-voices"
                />
                <span className="tag tag-in-vo-photo">
                  <i className="tag-i tag-i-badge">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="tag-svg tag-svg-sized"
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
                  </i>
                  Demo request
                </span>
              </div>
              <div data-voice="v2" className="ph ph-in-vo-photo">
                <Portrait
                  person={2}
                  className="el-img el-img-cover el-img-in-voices"
                />
                <span className="tag tag-in-vo-photo">
                  <i className="tag-i tag-i-badge">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="tag-svg tag-svg-sized"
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
                  </i>
                  Pricing question
                </span>
              </div>
              <div data-voice="v3" className="ph ph-in-vo-photo">
                <Portrait
                  person={3}
                  className="el-img el-img-cover el-img-in-voices"
                />
                <span className="tag tag-in-vo-photo">Callback request</span>
              </div>
              <span
                aria-hidden="true"
                className="qt qt-in-vo-photo qt-in-vo-photo-marker qt-in-vo-photo-base"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 64 64"
                  className="qt-svg qt-svg-sized"
                >
                  <path
                    fill="currentColor"
                    d="M8 40c0-12 6-20 18-24l2 5c-7 3-10 7-10 12h9v15H8zm28 0c0-12 6-20 18-24l2 5c-7 3-10 7-10 12h9v15H36z"
                  ></path>
                </svg>
              </span>
            </div>
            <div className="vo-card">
              <div className="vo-rate">
                <span aria-label="Example scenarios" className="stars">
                  <i className="stars-i stars-i-round">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="stars-svg stars-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
                      ></path>
                    </svg>
                  </i>
                  <i className="stars-i stars-i-round">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="stars-svg stars-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
                      ></path>
                    </svg>
                  </i>
                  <i className="stars-i stars-i-round">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="stars-svg stars-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
                      ></path>
                    </svg>
                  </i>
                  <i className="stars-i stars-i-round">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="stars-svg stars-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
                      ></path>
                    </svg>
                  </i>
                  <i className="stars-i stars-i-round">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="stars-svg stars-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
                      ></path>
                    </svg>
                  </i>
                </span>
                Examples from the reply queue
              </div>
              <div
                data-current="Tab 1"
                data-easing="ease"
                data-duration-in="300"
                data-duration-out="100"
                className="vo-tabs w-tabs"
              >
                <div className="vo-panes w-tab-content">
                  <div
                    data-w-tab="Tab 1"
                    className="vo-pane is-vo-pane-on w-tab-pane w--tab-active"
                  >
                    <blockquote className="vo-pane-blockquote vo-pane-blockquote-text">
                      “We’re evaluating tools for our team.{" "}
                      <mark className="vo-pane-mark vo-pane-mark-neon">
                        Can we book a demo
                      </mark>{" "}
                      next week to see how it works?”
                    </blockquote>
                    <div className="who who-in-vo-pane">
                      <div>
                        <strong className="who-strong who-strong-title">
                          Meeting request
                        </strong>
                        <span className="who-span who-span-note">
                          Next step · Check the calendar
                        </span>
                      </div>
                      <div className="fig fig-in-vo-pane">
                        <strong className="who-strong who-strong-title who-strong-text">
                          01
                        </strong>
                        <span className="who-span who-span-note">Schedule</span>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 2" className="vo-pane w-tab-pane">
                    <blockquote className="vo-pane-blockquote vo-pane-blockquote-text">
                      “We have ten people on our sales team.{" "}
                      <mark className="vo-pane-mark vo-pane-mark-neon">
                        Can you send a quote
                      </mark>{" "}
                      for an annual plan?”
                    </blockquote>
                    <div className="who who-in-vo-pane">
                      <div>
                        <strong className="who-strong who-strong-title">
                          Pricing question
                        </strong>
                        <span className="who-span who-span-note">
                          Next step · Review the request
                        </span>
                      </div>
                      <div className="fig fig-in-vo-pane">
                        <strong className="who-strong who-strong-title who-strong-text">
                          02
                        </strong>
                        <span className="who-span who-span-note">Review</span>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 3" className="vo-pane w-tab-pane">
                    <blockquote className="vo-pane-blockquote vo-pane-blockquote-text">
                      “Thanks for the information.{" "}
                      <mark className="vo-pane-mark vo-pane-mark-neon">
                        Could you call me
                      </mark>{" "}
                      tomorrow afternoon to go over the details?”
                    </blockquote>
                    <div className="who who-in-vo-pane">
                      <div>
                        <strong className="who-strong who-strong-title">
                          Callback request
                        </strong>
                        <span className="who-span who-span-note">
                          Next step · Assign a sales rep
                        </span>
                      </div>
                      <div className="fig fig-in-vo-pane">
                        <strong className="who-strong who-strong-title who-strong-text">
                          03
                        </strong>
                        <span className="who-span who-span-note">
                          Call back
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="picker picker-in-vo w-tab-menu">
                  <a
                    data-w-tab="Tab 1"
                    aria-label="Meeting request"
                    className="picker-button is-active-in-picker is-vo-cur w-inline-block w-tab-link w--current"
                  >
                    <Portrait
                      person={1}
                      className="picker-img picker-img-cover"
                    />
                  </a>
                  <a
                    data-w-tab="Tab 2"
                    aria-label="Pricing question"
                    className="picker-button is-active-in-picker w-inline-block w-tab-link"
                  >
                    <Portrait
                      person={2}
                      className="picker-img picker-img-cover"
                    />
                  </a>
                  <a
                    data-w-tab="Tab 3"
                    aria-label="Callback request"
                    className="picker-button is-active-in-picker w-inline-block w-tab-link"
                  >
                    <Portrait
                      person={3}
                      className="picker-img picker-img-cover"
                    />
                  </a>
                </div>
              </div>
              <div className="arrows arrows-in-vo">
                <div className="vo-stack">
                  <div className="vo-slot">
                    <div
                      aria-label="Previous reply"
                      tabIndex="0"
                      role="button"
                      className="prev prev-in-arrows prev-in-arrows-interactive"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arrows-svg arrows-svg-sized arrows-svg-turned"
                      >
                        <path
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="2"
                          stroke="currentColor"
                          fill="none"
                          d="M4 12h16M13 5l7 7-7 7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="vo-slot is-vo-hide">
                    <div
                      aria-label="Previous reply"
                      tabIndex="0"
                      role="button"
                      className="prev prev-in-arrows prev-in-arrows-interactive"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arrows-svg arrows-svg-sized arrows-svg-turned"
                      >
                        <path
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="2"
                          stroke="currentColor"
                          fill="none"
                          d="M4 12h16M13 5l7 7-7 7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="vo-slot is-vo-hide">
                    <div
                      aria-label="Previous reply"
                      tabIndex="0"
                      role="button"
                      className="prev prev-in-arrows prev-in-arrows-interactive"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arrows-svg arrows-svg-sized arrows-svg-turned"
                      >
                        <path
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="2"
                          stroke="currentColor"
                          fill="none"
                          d="M4 12h16M13 5l7 7-7 7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <span className="count count-in-arrows">
                  <b id="voCount" className="count-b count-b-bone">
                    <span className="vo-stack">
                      <span className="vo-slot">01</span>
                      <span className="vo-slot is-vo-hide">02</span>
                      <span className="vo-slot is-vo-hide">03</span>
                    </span>
                  </b>{" "}
                  / 03
                </span>
                <div className="vo-stack">
                  <div className="vo-slot">
                    <div
                      aria-label="Next reply"
                      tabIndex="0"
                      role="button"
                      className="next prev-in-arrows prev-in-arrows-interactive"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arrows-svg arrows-svg-sized"
                      >
                        <path
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="2"
                          stroke="currentColor"
                          fill="none"
                          d="M4 12h16M13 5l7 7-7 7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="vo-slot is-vo-hide">
                    <div
                      aria-label="Next reply"
                      tabIndex="0"
                      role="button"
                      className="next prev-in-arrows prev-in-arrows-interactive"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arrows-svg arrows-svg-sized"
                      >
                        <path
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="2"
                          stroke="currentColor"
                          fill="none"
                          d="M4 12h16M13 5l7 7-7 7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="vo-slot is-vo-hide">
                    <div
                      aria-label="Next reply"
                      tabIndex="0"
                      role="button"
                      className="next prev-in-arrows prev-in-arrows-interactive"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arrows-svg arrows-svg-sized"
                      >
                        <path
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="2"
                          stroke="currentColor"
                          fill="none"
                          d="M4 12h16M13 5l7 7-7 7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
