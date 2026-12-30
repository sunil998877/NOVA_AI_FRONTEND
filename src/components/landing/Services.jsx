import React from "react";
import { appUrl } from "./landingConfig";

export default function Services() {
  return (
    <>
      <section
        id="services"
        aria-labelledby="svc-title"
        className="section is-dark"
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
              <span>Features</span>
              <span className="n n-in-eyebrow">/ 05</span>
            </span>
            <div>
              <h2 id="svc-title" className="heading-2">
                Five outreach tools,{" "}
                <span className="fade fade-in-heading fade-dark">
                  one shared pipeline.
                </span>
              </h2>
            </div>
          </div>
          <div
            data-current="Brand"
            data-easing="ease"
            data-duration-in="0"
            data-duration-out="0"
            className="w-tabs"
          >
            <div className="svc-tabs w-tab-menu">
              <a
                data-w-tab="Brand"
                className="svc-tab fx is-svc-current w-inline-block w-tab-link w--current"
              >
                <span className="ic ic-in-svc-tab ic-active">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-tabs"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                    >
                      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"></path>
                    </g>
                  </svg>
                </span>
                <strong className="svc-tab-strong svc-tab-strong-title">
                  Lead discovery
                </strong>
                <span className="no no-in-svc-tab no-active">01</span>
              </a>
              <a
                data-w-tab="Search"
                className="svc-tab fx is-svc-link w-inline-block w-tab-link"
              >
                <span className="ic ic-in-svc-tab">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-tabs"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                    >
                      <circle r="6.5" cy="10.5" cx="10.5"></circle>
                      <path d="m20 20-4.8-4.8M7.5 12.5l2-2.5 2 1.5 2-3"></path>
                    </g>
                  </svg>
                </span>
                <strong className="svc-tab-strong svc-tab-strong-title">
                  AI email writer
                </strong>
                <span className="no no-in-svc-tab">02</span>
              </a>
              <a
                data-w-tab="Paid"
                className="svc-tab fx is-svc-link w-inline-block w-tab-link"
              >
                <span className="ic ic-in-svc-tab">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-tabs"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                    >
                      <path d="M4 10v4h3l9 5V5L7 10z"></path>
                      <path d="M7 14l1.5 5h2.5L10 14M19 9.5a3 3 0 0 1 0 5"></path>
                    </g>
                  </svg>
                </span>
                <strong className="svc-tab-strong svc-tab-strong-title">
                  Sales automation
                </strong>
                <span className="no no-in-svc-tab">03</span>
              </a>
              <a
                data-w-tab="Social"
                className="svc-tab fx is-svc-link w-inline-block w-tab-link"
              >
                <span className="ic ic-in-svc-tab">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-tabs"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      fill="none"
                    >
                      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"></path>
                      <circle r="3.5" cy="13" cx="12"></circle>
                    </g>
                  </svg>
                </span>
                <strong className="svc-tab-strong svc-tab-strong-title">
                  Voice calling
                </strong>
                <span className="no no-in-svc-tab">04</span>
              </a>
              <a
                data-w-tab="Web"
                className="svc-tab fx is-svc-link w-inline-block w-tab-link"
              >
                <span className="ic ic-in-svc-tab">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="ic-svg ic-svg-in-tabs"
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
                <strong className="svc-tab-strong svc-tab-strong-title">
                  Creator outreach
                </strong>
                <span className="no no-in-svc-tab">05</span>
              </a>
            </div>
            <div className="w-tab-content">
              <div
                data-w-tab="Brand"
                className="svc-tab-pane is-svc-open w-tab-pane w--tab-active"
              >
                <div className="svc-pane is-svc-pane-on">
                  <div
                    data-px=""
                    className="pane-media el-figure-x img-in-svc-pane"
                  >
                    <img
                      src="/nova/find.svg"
                      alt=""
                      className="el-img el-img-cover"
                      loading="lazy"
                    />
                    <span className="kpi kpi-in-img">
                      <strong className="kpi-strong kpi-strong-title">
                        B2B
                      </strong>
                      <span className="kpi-span kpi-span-note kpi-span-balanced">
                        prospects that fit your criteria
                      </span>
                    </span>
                  </div>
                  <div className="copy copy-in-svc-pane">
                    <h3 className="heading-3 subtitle-in-copy">
                      Find the right people
                    </h3>
                    <p className="copy-p copy-p-note">
                      Choose an industry, region and job title. Review company
                      research before you add a prospect to your pipeline.
                    </p>
                    <ul role="list" className="deliver deliver-in-svc-pane">
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Industry filters
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Company profiles
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Job titles
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Lead scoring
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        CSV import
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Contact lists
                      </li>
                    </ul>
                    <div className="facts facts-in-svc-pane">
                      <div className="facts-div facts-div-row">
                        <div>
                          <span className="facts-span facts-span-note">
                            Source
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Search
                          </strong>
                        </div>
                        <div>
                          <span className="facts-span facts-span-note">
                            Output
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Leads
                          </strong>
                        </div>
                      </div>
                      <a
                        data-wf--button--variant="ink"
                        href={appUrl + "/find-leads"}
                        className="btn w-inline-block"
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
                  </div>
                </div>
              </div>
              <div data-w-tab="Search" className="svc-tab-pane w-tab-pane">
                <div className="svc-pane is-svc-pane-on">
                  <div
                    data-px=""
                    className="pane-media el-figure-x img-in-svc-pane"
                  >
                    <img
                      src="/nova/write.svg"
                      alt=""
                      className="el-img el-img-cover"
                      loading="lazy"
                    />
                    <span className="kpi kpi-in-img">
                      <strong className="kpi-strong kpi-strong-title">4</strong>
                      <span className="kpi-span kpi-span-note kpi-span-balanced">
                        follow-up drafts per sequence
                      </span>
                    </span>
                  </div>
                  <div className="copy copy-in-svc-pane">
                    <h3 className="heading-3 subtitle-in-copy">
                      Write the first email
                    </h3>
                    <p className="copy-p copy-p-note">
                      Describe your offer and who it’s for. Edit NOVA’s subject
                      line and message before you schedule the campaign.
                    </p>
                    <ul role="list" className="deliver deliver-in-svc-pane">
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Subject lines
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Personalized copy
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Draft review
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Follow-up drafts
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Sender accounts
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Scheduling
                      </li>
                    </ul>
                    <div className="facts facts-in-svc-pane">
                      <div className="facts-div facts-div-row">
                        <div>
                          <span className="facts-span facts-span-note">
                            Format
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Email
                          </strong>
                        </div>
                        <div>
                          <span className="facts-span facts-span-note">
                            Editor
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            AI chat
                          </strong>
                        </div>
                      </div>
                      <a
                        data-wf--button--variant="ink"
                        href={appUrl + "/message-crafter"}
                        className="btn w-inline-block"
                      >
                        <div aria-hidden="true" className="sig"></div>
                        <span className="label label-in-btn">
                          <span className="label-span label-span-smooth">
                            Start writing
                          </span>
                          <span
                            aria-hidden="true"
                            className="label-span label-span-smooth label-span-next"
                          >
                            Start writing
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div data-w-tab="Paid" className="svc-tab-pane w-tab-pane">
                <div id="svc-3" className="svc-pane is-svc-pane-on">
                  <div
                    data-px=""
                    className="pane-media el-figure-x img-in-svc-pane"
                  >
                    <img
                      src="/nova/pipeline.svg"
                      alt=""
                      className="el-img el-img-cover"
                      loading="lazy"
                    />
                    <span className="kpi kpi-in-img">
                      <strong className="kpi-strong kpi-strong-title">3</strong>
                      <span className="kpi-span kpi-span-note kpi-span-balanced">
                        levels of human oversight
                      </span>
                    </span>
                  </div>
                  <div className="copy copy-in-svc-pane">
                    <h3 className="heading-3 subtitle-in-copy">
                      Choose the next step
                    </h3>
                    <p className="copy-p copy-p-note">
                      NOVA weighs past activity to suggest an email, a call or a
                      pause. Set when a sales rep needs to approve the action.
                    </p>
                    <ul role="list" className="deliver deliver-in-svc-pane">
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Lead priority
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Reply analysis
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Approvals
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Contact limits
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Follow-up timing
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Opt-out checks
                      </li>
                    </ul>
                    <div className="facts facts-in-svc-pane">
                      <div className="facts-div facts-div-row">
                        <div>
                          <span className="facts-span facts-span-note">
                            Engine
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            ASE
                          </strong>
                        </div>
                        <div>
                          <span className="facts-span facts-span-note">
                            Control
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Team
                          </strong>
                        </div>
                      </div>
                      <a
                        data-wf--button--variant="ink"
                        href="#plans"
                        className="btn w-inline-block"
                      >
                        <div aria-hidden="true" className="sig"></div>
                        <span className="label label-in-btn">
                          <span className="label-span label-span-smooth">
                            See modes
                          </span>
                          <span
                            aria-hidden="true"
                            className="label-span label-span-smooth label-span-next"
                          >
                            See modes
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div data-w-tab="Social" className="svc-tab-pane w-tab-pane">
                <div id="svc-4" className="svc-pane is-svc-pane-on">
                  <div
                    data-px=""
                    className="pane-media el-figure-x img-in-svc-pane"
                  >
                    <img
                      src="/nova/calls.svg"
                      alt=""
                      className="el-img el-img-cover"
                      loading="lazy"
                    />
                    <span className="kpi kpi-in-img">
                      <strong className="kpi-strong kpi-strong-title">
                        1:1
                      </strong>
                      <span className="kpi-span kpi-span-note kpi-span-balanced">
                        calls with context
                      </span>
                    </span>
                  </div>
                  <div className="copy copy-in-svc-pane">
                    <h3 className="heading-3 subtitle-in-copy">
                      Pick up the phone
                    </h3>
                    <p className="copy-p copy-p-note">
                      Queue a callback when a buyer asks to talk. Pass the call
                      to an available rep with the lead’s history at hand.
                    </p>
                    <ul role="list" className="deliver deliver-in-svc-pane">
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Click to call
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Callback queue
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Call history
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Team availability
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Live transfers
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Calling hours
                      </li>
                    </ul>
                    <div className="facts facts-in-svc-pane">
                      <div className="facts-div facts-div-row">
                        <div>
                          <span className="facts-span facts-span-note">
                            Channel
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Voice
                          </strong>
                        </div>
                        <div>
                          <span className="facts-span facts-span-note">
                            Provider
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Plivo
                          </strong>
                        </div>
                      </div>
                      <a
                        data-wf--button--variant="ink"
                        href={appUrl + "/ase/calls"}
                        className="btn w-inline-block"
                      >
                        <div aria-hidden="true" className="sig"></div>
                        <span className="label label-in-btn">
                          <span className="label-span label-span-smooth">
                            View calls
                          </span>
                          <span
                            aria-hidden="true"
                            className="label-span label-span-smooth label-span-next"
                          >
                            View calls
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div data-w-tab="Web" className="svc-tab-pane w-tab-pane">
                <div id="svc-5" className="svc-pane is-svc-pane-on">
                  <div
                    data-px=""
                    className="pane-media el-figure-x img-in-svc-pane"
                  >
                    <img
                      src="/nova/creators.svg"
                      alt=""
                      className="el-img el-img-cover"
                      loading="lazy"
                    />
                    <span className="kpi kpi-in-img">
                      <strong className="kpi-strong kpi-strong-title">3</strong>
                      <span className="kpi-span kpi-span-note kpi-span-balanced">
                        social platforms to explore
                      </span>
                    </span>
                  </div>
                  <div className="copy copy-in-svc-pane">
                    <h3 className="heading-3 subtitle-in-copy">
                      Work with creators
                    </h3>
                    <p className="copy-p copy-p-note">
                      Find creators by topic, save profiles and discuss rates or
                      deliverables in a shared collaboration portal.
                    </p>
                    <ul role="list" className="deliver deliver-in-svc-pane">
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        YouTube
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Instagram
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        X profiles
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Saved lists
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Proposals
                      </li>
                      <li className="deliver-li deliver-li-row deliver-li-marker">
                        Creator chat
                      </li>
                    </ul>
                    <div className="facts facts-in-svc-pane">
                      <div className="facts-div facts-div-row">
                        <div>
                          <span className="facts-span facts-span-note">
                            Channel
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Social
                          </strong>
                        </div>
                        <div>
                          <span className="facts-span facts-span-note">
                            Access
                          </span>
                          <strong className="facts-strong facts-strong-title">
                            Portal
                          </strong>
                        </div>
                      </div>
                      <a
                        data-wf--button--variant="ink"
                        href={appUrl + "/find-influencers"}
                        className="btn w-inline-block"
                      >
                        <div aria-hidden="true" className="sig"></div>
                        <span className="label label-in-btn">
                          <span className="label-span label-span-smooth">
                            Find creators
                          </span>
                          <span
                            aria-hidden="true"
                            className="label-span label-span-smooth label-span-next"
                          >
                            Find creators
                          </span>
                        </span>
                      </a>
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
