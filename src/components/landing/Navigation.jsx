import React from "react";
import { appUrl } from "./landingConfig";

export default function Navigation() {
  return (
    <>
      <div className="nav-component">
        <header aria-label="Main" className="nav">
          <a
            href="/"
            aria-label="NOVA AI home"
            aria-current="page"
            className="logo logo-in-nav w--current"
          >
            <span className="mark mark-in-logo">
              <svg viewBox="436 259 394 464" aria-hidden="true" fill="currentColor">
                <defs>
                  <linearGradient id="nova-nav-highlight" x1="0" y1="1" x2=".65" y2="0">
                    <stop stopColor="#00c6e0" />
                    <stop offset=".55" stopColor="#10e3ce" />
                    <stop offset="1" stopColor="#69fac9" />
                  </linearGradient>
                </defs>
                <path d="M436 377 627 259 644 270V324L687 297 706 309V389L587 462V505L692 441 708 451V502L753 474 769 484V534L813 507 829 517V600L637 723 436 599Z" />
                <path
                  fill="url(#nova-nav-highlight)"
                  d="M466 388 619 294V338L501 411V565L519 576 683 475V516L523 616 466 581Z
                     M526 426 682 329V371L561 446V521L526 542Z
                     M603 596 744 509V549L636 616Z
                     M547 631 579 611 636 646 804 542V584L638 687Z"
                />
              </svg>
              <span className="word word-in-logo">NOVA AI</span>
            </span>
          </a>
          <div className="nav-right logo-in-nav">
            <nav aria-label="Primary" className="nav-links">
              <a
                href="/"
                aria-current="page"
                className="nav-links-a nav-links-a-pill nav-links-a-interactive w--current"
              >
                Home
              </a>
              <a
                href="#studio"
                className="nav-links-a nav-links-a-pill nav-links-a-interactive"
              >
                Platform
              </a>
              <a
                href="#services"
                className="nav-links-a nav-links-a-pill nav-links-a-interactive"
              >
                Features
              </a>
              <a
                href="#work"
                className="nav-links-a nav-links-a-pill nav-links-a-interactive"
              >
                Tools
              </a>
              <a
                href={appUrl + "/login"}
                className="nav-links-a nav-links-a-pill nav-links-a-interactive"
              >
                Log in
              </a>
            </nav>
            <div className="button-nav">
              <a
                data-wf--button--variant="neon-outline"
                href={appUrl + "/signup"}
                className="btn w-variant-776228c8-ab0c-4a19-f56a-6b2f0da05cc1 w-inline-block"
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
            <div
              id="menuBtn"
              tabIndex="0"
              role="button"
              aria-controls="menu"
              aria-expanded="false"
              aria-label="Open menu"
              className="menu-btn"
            >
              <div className="bars bars-in-menu-btn bars-in-menu-btn-marker bars-in-menu-btn-base"></div>
            </div>
          </div>
        </header>
        <nav id="menu" aria-label="Site menu" className="menu">
          <div className="menu-links">
            <div className="m-row">
              <a
                href="/"
                aria-current="page"
                className="m-main m-main-in-menu-links m-main-in-menu-links-interactive m-main-in-row w--current"
              >
                Home
              </a>
              <span className="m-alts">
                <a
                  href="/"
                  aria-current="page"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive w--current"
                >
                  Top
                </a>
                <a
                  href={appUrl + "/signup"}
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Join
                </a>
              </span>
            </div>
            <div className="m-row">
              <a
                href="#studio"
                className="m-main m-main-in-menu-links m-main-in-menu-links-interactive m-main-in-row"
              >
                Platform
              </a>
              <span className="m-alts">
                <a
                  href="#studio"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  About
                </a>
                <a
                  href="#team"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Team
                </a>
              </span>
            </div>
            <div className="m-row">
              <a
                href="#services"
                className="m-main m-main-in-menu-links m-main-in-menu-links-interactive m-main-in-row"
              >
                Features
              </a>
              <span className="m-alts">
                <a
                  href="#work"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Tools
                </a>
                <a
                  href="#process"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Flow
                </a>
                <a
                  href="#faq"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  FAQ
                </a>
              </span>
            </div>
            <div className="m-row">
              <a
                href="#work"
                className="m-main m-main-in-menu-links m-main-in-menu-links-interactive m-main-in-row"
              >
                Workspace
              </a>
              <span className="m-alts">
                <a
                  href="#work"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Apps
                </a>
                <a
                  href={appUrl + "/ase/pipeline"}
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  CRM
                </a>
              </span>
            </div>
            <div className="m-row">
              <a
                href="#plans"
                className="m-main m-main-in-menu-links m-main-in-menu-links-interactive m-main-in-row"
              >
                AI modes
              </a>
              <span className="m-alts">
                <a
                  href="#plans"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Setup
                </a>
                <a
                  href="#faq"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  FAQ
                </a>
              </span>
            </div>
            <div className="m-row">
              <a
                href="#journal"
                className="m-main m-main-in-menu-links m-main-in-menu-links-interactive m-main-in-row"
              >
                Resources
              </a>
              <span className="m-alts">
                <a
                  href="#journal"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Guide
                </a>
                <a
                  href="#faq"
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  FAQs
                </a>
                <a
                  href={appUrl + "/login"}
                  className="menu-links-a m-main-in-menu-links m-main-in-menu-links-interactive menu-links-a-pill menu-links-a-interactive"
                >
                  Login
                </a>
              </span>
            </div>
            <div className="m-row">
              <a
                href={appUrl + "/signup"}
                className="m-main m-main-in-menu-links m-main-in-menu-links-interactive m-main-in-row"
              >
                Get started
              </a>
            </div>
          </div>
          <div className="menu-side">
            <div>
              <h4 className="menu-side-label menu-side-label-caps">
                Workspace
              </h4>
              <a
                href={appUrl + "/signup"}
                className="menu-side-a menu-side-a-text"
              >
                Create account
              </a>
              <a
                href={appUrl + "/login"}
                className="menu-side-a menu-side-a-text"
              >
                Log in
              </a>
            </div>
            <div>
              <h4 className="menu-side-label menu-side-label-caps">
                Built for
              </h4>
              <p className="menu-side-p menu-side-p-text">
                Sales and marketing
                <br />
                Founders and agencies
              </p>
            </div>
            <div>
              <h4 className="menu-side-label menu-side-label-caps">Access</h4>
              <p className="menu-side-p menu-side-p-text">
                Sign in with Google or email
              </p>
            </div>
            <div className="m-util m-util-in-menu-side">
              <h4 className="menu-side-label menu-side-label-caps menu-side-label-base">
                Quick links
              </h4>
              <a
                href="#studio"
                className="menu-side-a menu-side-a-text menu-side-a-note menu-side-a-interactive"
              >
                Overview
              </a>
              <a
                href="#faq"
                className="menu-side-a menu-side-a-text menu-side-a-note menu-side-a-interactive"
              >
                FAQ
              </a>
              <a
                href="#awards"
                className="menu-side-a menu-side-a-text menu-side-a-note menu-side-a-interactive"
              >
                Integrations
              </a>
              <a
                href="#process"
                className="menu-side-a menu-side-a-text menu-side-a-note menu-side-a-interactive"
              >
                How it works
              </a>
              <a
                href="#work"
                className="menu-side-a menu-side-a-text menu-side-a-note menu-side-a-interactive"
              >
                Sales tools
              </a>
              <a
                href={appUrl + "/forgot-password"}
                className="menu-side-a menu-side-a-text menu-side-a-note menu-side-a-interactive"
              >
                Reset password
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
