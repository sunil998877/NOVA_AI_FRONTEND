import React from "react";
import { appUrl } from "./landingConfig";

export default function Integrations() {
  return (
    <>
      <section
        id="awards"
        aria-labelledby="awards-title"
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
              <span>Integrations</span>
              <span className="n n-in-eyebrow">/ 05</span>
            </span>
            <div>
              <h2 id="awards-title" className="heading-2">
                Connect the tools{" "}
                <span className="fade fade-in-heading fade-dark">
                  you already use.
                </span>
              </h2>
            </div>
          </div>
          <div className="aw-list">
            <a href={appUrl + "/meetings"} className="aw-row fx">
              <span className="yr yr-in-aw-row">01</span>
              <span className="nm nm-in-aw-row">
                Google Calendar
                <small className="nm-small nm-small-note">
                  Meeting scheduling
                </small>
              </span>
              <span className="res res-in-aw-row">Calendar</span>
              <span aria-hidden="true" className="arw arw-in-aw-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="arw-svg arw-svg-in-awards"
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
            <a href={appUrl + "/meetings"} className="aw-row fx">
              <span className="yr yr-in-aw-row">02</span>
              <span className="nm nm-in-aw-row">
                Zoom
                <small className="nm-small nm-small-note">Video meetings</small>
              </span>
              <span className="res res-in-aw-row">Video</span>
              <span aria-hidden="true" className="arw arw-in-aw-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="arw-svg arw-svg-in-awards"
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
            <a href={appUrl + "/ase/calls"} className="aw-row fx">
              <span className="yr yr-in-aw-row">03</span>
              <span className="nm nm-in-aw-row">
                Plivo
                <small className="nm-small nm-small-note">Phone calls</small>
              </span>
              <span className="res res-in-aw-row">Voice</span>
              <span aria-hidden="true" className="arw arw-in-aw-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="arw-svg arw-svg-in-awards"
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
            <a href={appUrl + "/email-accounts"} className="aw-row fx">
              <span className="yr yr-in-aw-row">04</span>
              <span className="nm nm-in-aw-row">
                Gmail
                <small className="nm-small nm-small-note">
                  Sender accounts
                </small>
              </span>
              <span className="res res-in-aw-row">Email</span>
              <span aria-hidden="true" className="arw arw-in-aw-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="arw-svg arw-svg-in-awards"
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
            <a href={appUrl + "/campaigns"} className="aw-row fx">
              <span className="yr yr-in-aw-row">05</span>
              <span className="nm nm-in-aw-row">
                Google Sheets
                <small className="nm-small nm-small-note">Campaign sync</small>
              </span>
              <span className="res res-in-aw-row">Data</span>
              <span aria-hidden="true" className="arw arw-in-aw-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="arw-svg arw-svg-in-awards"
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
      </section>
    </>
  );
}
