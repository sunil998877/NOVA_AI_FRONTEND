import React from "react";
import { appUrl } from "./landingConfig";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="news news-in-footer-top">
              <p className="news-p news-p-text">Bring sales and marketing together in your NOVA workspace.</p>
              <div className="news-form-block">
                <a href={appUrl + "/signup"} className="news-form news-form-row" style={{ textDecoration: "none" }}>
                  <span className="news-input news-input-pill news-input-hint w-input" style={{ display: "flex", alignItems: "center" }}>Get started with NOVA</span>
                  <span aria-hidden="true" className="news-button news-button-round w-button" style={{ display: "grid", placeItems: "center" }}>→</span>
                </a>
              </div>
              <div className="f-contact">
                <a
                  href={appUrl + "/signup"}
                  className="f-contact-a f-contact-a-interactive"
                >
                  Create account
                </a>
                <a
                  href={appUrl + "/login"}
                  className="f-contact-a f-contact-a-interactive"
                >
                  Log in
                </a>
                <span>Sales and marketing software</span>
              </div>
            </div>
            <div>
              <h2 className="footer-label footer-label-caps">Product</h2>
              <ul role="list" className="footer-top-div-ul">
                <li>
                  <a href="#studio" className="footer-a footer-a-interactive">
                    Overview
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#services" className="footer-a footer-a-interactive">
                    Features
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#work" className="footer-a footer-a-interactive">
                    Sales tools
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#plans" className="footer-a footer-a-interactive">
                    AI modes
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#journal" className="footer-a footer-a-interactive">
                    Quick start
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="footer-label footer-label-caps">Workspace</h2>
              <ul role="list" className="footer-top-div-ul">
                <li>
                  <a
                    href={appUrl + "/dashboard"}
                    className="footer-a footer-a-interactive"
                  >
                    Dashboard
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#team" className="footer-a footer-a-interactive">
                    Teams
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#process" className="footer-a footer-a-interactive">
                    Workflow
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#awards" className="footer-a footer-a-interactive">
                    Integrations
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#faq" className="footer-a footer-a-interactive">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="footer-label footer-label-caps">Account</h2>
              <ul role="list" className="footer-top-div-ul">
                <li>
                  <a
                    href={appUrl + "/signup"}
                    className="footer-a footer-a-interactive"
                  >
                    Get started
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a
                    href={appUrl + "/find-leads"}
                    className="footer-a footer-a-interactive"
                  >
                    Lead search
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href="#faq" className="footer-a footer-a-interactive">
                    FAQ
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a
                    href={appUrl + "/campaigns"}
                    className="footer-a footer-a-interactive"
                  >
                    Campaigns
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a href={appUrl + "/meetings"} className="footer-a footer-a-interactive">
                    Meetings
                  </a>
                </li>
                <li className="footer-li footer-li-next">
                  <a
                    href={appUrl + "/login"}
                    className="footer-a footer-a-interactive"
                  >
                    Sign in
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div aria-hidden="true" className="footer-run">
            <div className="marquee">
              <div className="marquee-div marquee-div-row">
                <span className="item item-in-footer-run">NOVA AI</span>
                <span className="item item-in-footer-run">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-large"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-footer-run item-in-footer-run-outline">
                  Get started
                </span>
                <span className="item item-in-footer-run">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-large"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
              </div>
              <div className="marquee-div marquee-div-row">
                <span className="item item-in-footer-run">NOVA AI</span>
                <span className="item item-in-footer-run">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-large"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-footer-run item-in-footer-run-outline">
                  Get started
                </span>
                <span className="item item-in-footer-run">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-large"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div>
              © 2026 NOVA AI.{" "}
              <a
                href="#studio"
                className="footer-bottom-a footer-bottom-a-interactive"
              >
                Platform
              </a>{" "}
              ·{" "}
              <a
                href="#services"
                className="footer-bottom-a footer-bottom-a-interactive"
              >
                Features
              </a>
            </div>
            <div className="links links-in-footer-bottom">
              <a
                href="#studio"
                className="footer-bottom-a footer-bottom-a-interactive"
              >
                Overview
              </a>
              <a
                href="#work"
                className="footer-bottom-a footer-bottom-a-interactive"
              >
                Tools
              </a>
              <a
                href="#faq"
                className="footer-bottom-a footer-bottom-a-interactive"
              >
                FAQ
              </a>
              <a
                href={appUrl + "/login"}
                className="footer-bottom-a footer-bottom-a-interactive"
              >
                Log in
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
