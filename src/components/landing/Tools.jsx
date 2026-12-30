import React from "react";
import { appUrl } from "./landingConfig";

export default function Tools() {
  return (
    <>
      <section
        id="work"
        aria-labelledby="work-title"
        className="section is-light"
      >
        <div className="container">
          <div className="work-head">
            <h2 id="work-title" className="big display big-in-work-head">
              <span className="line-first">Sales</span>
              <span className="line-second line-in-big">
                <span className="o o-in-big">tools</span>
                <span className="count count-in-big">6 workflows</span>
              </span>
            </h2>
            <div className="right right-in-work-head">
              <a
                href={appUrl + "/dashboard"}
                aria-label="Open dashboard"
                data-spin=""
                className="badge-rot spin-badge w-inline-block"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="txt txt-in-badge-rot txt-in"
                >
                  <defs>
                    <path
                      d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
                      id="ringWork"
                    ></path>
                  </defs>
                  <text
                    style={{ fontSize: 19 }}
                    className="txt-text ring-text ring-text-tone ring-text-size"
                  >
                    <textPath
                      lengthAdjust="spacing"
                      textLength="496"
                      href="#ringWork"
                    >
                      EXPLORE NOVA ✦ SALES TOOLS ✦
                    </textPath>
                  </text>
                </svg>
                <span className="core core-in-badge-rot core-in-spin-badge">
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
              <p className="muted">
                Choose a task to open it in your workspace. Sign in first if you
                haven’t already.
              </p>
            </div>
          </div>
          <div
            data-current="All"
            data-easing="ease"
            data-duration-in="0"
            data-duration-out="0"
            className="w-tabs"
          >
            <div className="filters w-tab-menu">
              <a
                data-w-tab="All"
                className="filter w-inline-block w-tab-link w--current"
              >
                All<span className="c c-in-filter">06</span>
              </a>
              <a
                data-w-tab="Brand"
                className="filter w-inline-block w-tab-link"
              >
                Leads<span className="c c-in-filter">02</span>
              </a>
              <a
                data-w-tab="SEO and Web"
                className="filter w-inline-block w-tab-link"
              >
                Email<span className="c c-in-filter">02</span>
              </a>
              <a
                data-w-tab="Paid and Social"
                className="filter w-inline-block w-tab-link"
              >
                <div>Calls &amp; more</div>
                <span className="c c-in-filter">02</span>
              </a>
            </div>
            <div className="tabs-content-open w-tab-content">
              <div data-w-tab="All" className="w-tab-pane w--tab-active">
                <div className="w-dyn-list">
                  <div role="list" className="work-grid w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/find-leads"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/find.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">01</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Lead discovery
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Find companies
                            </span>
                            <span className="tags-span res-in-tags">Leads</span>
                            <span className="tags-span res-in-tags">
                              Research
                            </span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/message-crafter"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/write.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">02</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Message Crafter
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Draft emails
                            </span>
                            <span className="tags-span res-in-tags">Email</span>
                            <span className="tags-span res-in-tags">
                              AI writer
                            </span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/ase/calls"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/calls.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">03</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Voice calls
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Review callbacks
                            </span>
                            <span className="tags-span res-in-tags">Calls</span>
                            <span className="tags-span res-in-tags">Team</span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/ase/pipeline"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/pipeline.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">04</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Sales pipeline
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Track progress
                            </span>
                            <span className="tags-span res-in-tags">Leads</span>
                            <span className="tags-span res-in-tags">CRM</span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/campaigns"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/send.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">05</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Campaigns
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Plan a sequence
                            </span>
                            <span className="tags-span res-in-tags">Email</span>
                            <span className="tags-span res-in-tags">
                              Tracking
                            </span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/meetings"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/meet.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">06</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Meetings
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Manage demos
                            </span>
                            <span className="tags-span res-in-tags">
                              Calendar
                            </span>
                            <span className="tags-span res-in-tags">Video</span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div data-w-tab="Brand" className="w-tab-pane">
                <div className="w-dyn-list">
                  <div role="list" className="work-grid w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/find-leads"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/find.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">01</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Lead discovery
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Find companies
                            </span>
                            <span className="tags-span res-in-tags">Leads</span>
                            <span className="tags-span res-in-tags">
                              Research
                            </span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/ase/pipeline"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/pipeline.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">04</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Sales pipeline
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Track progress
                            </span>
                            <span className="tags-span res-in-tags">Leads</span>
                            <span className="tags-span res-in-tags">CRM</span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div data-w-tab="SEO and Web" className="w-tab-pane">
                <div className="w-dyn-list">
                  <div role="list" className="work-grid w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/message-crafter"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/write.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">02</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Message Crafter
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Draft emails
                            </span>
                            <span className="tags-span res-in-tags">Email</span>
                            <span className="tags-span res-in-tags">
                              AI writer
                            </span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/campaigns"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/send.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">05</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Campaigns
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Plan a sequence
                            </span>
                            <span className="tags-span res-in-tags">Email</span>
                            <span className="tags-span res-in-tags">
                              Tracking
                            </span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div data-w-tab="Paid and Social" className="w-tab-pane">
                <div className="w-dyn-list">
                  <div role="list" className="work-grid w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/ase/calls"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/calls.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">03</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Voice calls
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Review callbacks
                            </span>
                            <span className="tags-span res-in-tags">Calls</span>
                            <span className="tags-span res-in-tags">Team</span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="w-dyn-item">
                      <a
                        href={appUrl + "/meetings"}
                        className="proj proj-in-work-grid-three w-inline-block"
                      >
                        <div
                          data-px=""
                          className="media el-figure-x media-in-proj media-in-proj-shade"
                        >
                          <img
                            src="/nova/meet.svg"
                            alt=""
                            className="el-img el-img-cover"
                            loading="lazy"
                          />
                          <span className="yr yr-in-proj">NOVA</span>
                          <span
                            aria-hidden="true"
                            className="view view-in-proj"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="view-svg view-svg-sized"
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
                            Open
                            <br />
                            tool
                          </span>
                        </div>
                        <div className="info info-in-proj">
                          <span className="no no-in-info">06</span>
                          <h3 className="heading-3 subtitle-in-info subtitle-in-proj">
                            Meetings
                          </h3>
                          <div className="tags tags-in-info">
                            <span className="res res-in-tags res-in-tags-neon">
                              Manage demos
                            </span>
                            <span className="tags-span res-in-tags">
                              Calendar
                            </span>
                            <span className="tags-span res-in-tags">Video</span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="work-foot">
            <a
              data-wf--button--variant="ink"
              href={appUrl + "/dashboard"}
              className="btn w-inline-block"
            >
              <div aria-hidden="true" className="sig"></div>
              <span className="label label-in-btn">
                <span className="label-span label-span-smooth">
                  Open your dashboard
                </span>
                <span
                  aria-hidden="true"
                  className="label-span label-span-smooth label-span-next"
                >
                  Open your dashboard
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
