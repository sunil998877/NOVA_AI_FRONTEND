import React from "react";
import { appUrl } from "./landingConfig";

export default function QuickStart() {
  return (
    <>
      <section
        id="journal"
        aria-labelledby="journal-title"
        className="section is-dark"
      >
        <div className="container">
          <div className="blog-head">
            <div>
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
                <span>Quick start</span>
                <span className="n n-in-eyebrow">/ 04</span>
              </span>
              <h2 id="journal-title" className="heading-2 title-in-blog-head">
                Your first campaign{" "}
                <span className="fade fade-in-heading fade-dark">
                  starts here.
                </span>
              </h2>
            </div>
            <a
              data-wf--button--variant="neon"
              href="#process"
              className="btn w-variant-2d0d1c72-56bb-6b48-4f32-e0df51790ce7 w-inline-block"
            >
              <div aria-hidden="true" className="sig"></div>
              <span className="label label-in-btn">
                <span className="label-span label-span-smooth">
                  View workflow
                </span>
                <span
                  aria-hidden="true"
                  className="label-span label-span-smooth label-span-next"
                >
                  View workflow
                </span>
              </span>
            </a>
          </div>
          <div className="blog-list">
            <div className="w-dyn-list">
              <div role="list" className="w-dyn-items">
                <div role="listitem" className="w-dyn-item">
                  <article className="post-feat">
                    <a
                      data-px=""
                      href={appUrl + "/find-leads"}
                      className="media el-figure-x media-in-post-feat w-inline-block"
                    >
                      <img
                        src="/nova/find.svg"
                        alt=""
                        className="el-img el-img-cover"
                        loading="lazy"
                      />
                      <span className="cat cat-in-post-feat">Leads</span>
                      <span className="sr-only">Open lead discovery</span>
                    </a>
                    <div>
                      <h3 className="heading-3 subtitle-in-post-feat">
                        <a
                          href={appUrl + "/find-leads"}
                          className="post-feat-a post-feat-a-interactive"
                        >
                          <span className="sr-only">Open lead discovery</span>
                          <span>
                            Build a list of companies that fit your offer
                          </span>
                        </a>
                      </h3>
                      <p className="post-feat-p post-feat-p-muted">
                        Choose industries, countries and decision-makers. Review
                        each company before adding it to your pipeline.
                      </p>
                    </div>
                    <div className="side side-in-post-feat">
                      <div className="meta-row">
                        <span className="meta-row-span meta-row-span-row">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            className="meta-row-svg meta-row-svg-sized"
                          >
                            <g
                              strokeLinecap="round"
                              strokeWidth="1.8"
                              stroke="currentColor"
                              fill="none"
                            >
                              <circle r="4" cy="8" cx="12"></circle>
                              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"></path>
                            </g>
                          </svg>
                          In<span>Find Leads</span>
                        </span>
                        <span className="meta-row-span meta-row-span-row">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            className="meta-row-svg meta-row-svg-sized"
                          >
                            <path
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                              stroke="currentColor"
                              fill="none"
                              d="M4 5h16v11H9l-5 4z"
                            ></path>
                          </svg>
                          <span>Step 01</span>
                        </span>
                      </div>
                      <a
                        href={appUrl + "/find-leads"}
                        className="btn btn-neon btn-ink-text w-inline-block"
                      >
                        <div aria-hidden="true" className="sig"></div>
                        <span className="label label-in-btn">
                          <span className="label-span label-span-smooth">
                            Find leads
                          </span>
                          <span
                            aria-hidden="true"
                            className="label-span label-span-smooth label-span-next"
                          >
                            Find leads
                          </span>
                        </span>
                      </a>
                    </div>
                  </article>
                </div>
              </div>
            </div>
            <div className="w-dyn-list">
              <div role="list" className="w-dyn-items">
                <div role="listitem" className="w-dyn-item">
                  <a
                    href={appUrl + "/message-crafter"}
                    className="post-row fx w-inline-block"
                  >
                    <span className="date date-in-post-row">
                      <strong className="date-strong date-strong-title">
                        02
                      </strong>
                      <span className="date-span date-span-text">AI</span>
                    </span>
                    <h3 className="heading-3 subtitle-in-post-row">
                      Write a personal introduction with NOVA
                    </h3>
                    <span className="meta-row meta-row-in-post-row">
                      <span className="meta-row-span meta-row-span-row">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className="meta-row-svg meta-row-svg-sized"
                        >
                          <g
                            strokeLinecap="round"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            fill="none"
                          >
                            <circle r="4" cy="8" cx="12"></circle>
                            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"></path>
                          </g>
                        </svg>
                        In<span>Message Crafter</span>
                      </span>
                      <span className="meta-row-span meta-row-span-row">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className="meta-row-svg meta-row-svg-sized"
                        >
                          <path
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            fill="none"
                            d="M4 5h16v11H9l-5 4z"
                          ></path>
                        </svg>
                        <span>Step 02</span>
                      </span>
                    </span>
                    <span aria-hidden="true" className="arw arw-in-post-row">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arw-svg arw-svg-in-post-row"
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
                <div role="listitem" className="w-dyn-item">
                  <a href={appUrl + "/campaigns"} className="post-row fx w-inline-block">
                    <span className="date date-in-post-row">
                      <strong className="date-strong date-strong-title">
                        03
                      </strong>
                      <span className="date-span date-span-text">GO</span>
                    </span>
                    <h3 className="heading-3 subtitle-in-post-row">
                      Choose a sender and schedule your emails
                    </h3>
                    <span className="meta-row meta-row-in-post-row">
                      <span className="meta-row-span meta-row-span-row">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className="meta-row-svg meta-row-svg-sized"
                        >
                          <g
                            strokeLinecap="round"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            fill="none"
                          >
                            <circle r="4" cy="8" cx="12"></circle>
                            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"></path>
                          </g>
                        </svg>
                        In<span>Campaigns</span>
                      </span>
                      <span className="meta-row-span meta-row-span-row">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className="meta-row-svg meta-row-svg-sized"
                        >
                          <path
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            fill="none"
                            d="M4 5h16v11H9l-5 4z"
                          ></path>
                        </svg>
                        <span>Step 03</span>
                      </span>
                    </span>
                    <span aria-hidden="true" className="arw arw-in-post-row">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arw-svg arw-svg-in-post-row"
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
                <div role="listitem" className="w-dyn-item">
                  <a href={appUrl + "/ase/replies"} className="post-row fx w-inline-block">
                    <span className="date date-in-post-row">
                      <strong className="date-strong date-strong-title">
                        04
                      </strong>
                      <span className="date-span date-span-text">UP</span>
                    </span>
                    <h3 className="heading-3 subtitle-in-post-row">
                      Review replies and plan your next step
                    </h3>
                    <span className="meta-row meta-row-in-post-row">
                      <span className="meta-row-span meta-row-span-row">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className="meta-row-svg meta-row-svg-sized"
                        >
                          <g
                            strokeLinecap="round"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            fill="none"
                          >
                            <circle r="4" cy="8" cx="12"></circle>
                            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"></path>
                          </g>
                        </svg>
                        In<span>Reply queue</span>
                      </span>
                      <span className="meta-row-span meta-row-span-row">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className="meta-row-svg meta-row-svg-sized"
                        >
                          <path
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            fill="none"
                            d="M4 5h16v11H9l-5 4z"
                          ></path>
                        </svg>
                        <span>Step 04</span>
                      </span>
                    </span>
                    <span aria-hidden="true" className="arw arw-in-post-row">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="arw-svg arw-svg-in-post-row"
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
        </div>
      </section>
    </>
  );
}
