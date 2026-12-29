import React, { useEffect, useState } from "react";

const appUrl = (import.meta.env.VITE_NOVA_APP_URL || "").replace(/\/+$/, "");

const NOVA_LANDING_SCRIPTS = [
  "jquery.js",
  "webflow.schunk.0dd449af14aea487.js",
  "webflow.schunk.2f8fd4260fe41f39.js",
  "webflow.5fa1ac2c.d37c1519417018dd.js",
  "gsap.min.js",
  "SplitText.min.js",
  "ScrollTrigger.min.js",
  "motion.js",
];

function Portrait({ person, className }) {
  const x = (person - 1) % 2;
  const y = Math.floor((person - 1) / 2);
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox={`${x * 627 + 4} ${y * 627 + 4} 619 619`}
      preserveAspectRatio="xMidYMid slice"
      style={{ overflow: "hidden", display: "block" }}
    >
      <image href="/nova/people.png" width="1254" height="1254" />
    </svg>
  );
}

function Navigation() {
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
            <span aria-hidden="true" className="mark mark-in-logo">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                className="mark-svg mark-svg-sized"
              >
                <path
                  fill="currentColor"
                  d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                ></path>
              </svg>
            </span>{" "}
            <span className="word word-in-logo">NOVA AI</span>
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
function Hero() {
  return (
    <>
      <section aria-label="Introduction" className="hero">
        <div aria-hidden="true" className="hero-bg"></div>
        <div className="container container-in-hero">
          <div className="hero-inner">
            <h1 aria-label="NOVA Sales Engine" className="hero-title display">
              <span className="row row-first row-in-hero-title">
                <span>Nova</span>{" "}
                <span aria-hidden="true" className="g-sun">
                  <div className="g-sun-i g-sun-i-pill"></div>
                  <div className="g-sun-b g-sun-b-placed"></div>
                </span>{" "}
                <span className="hero-note">
                  <div className="dash dash-in-hero-note"></div>Autonomous prospecting, hyper-personalized emails, and instant meeting booking — powered by NOVA AI.
                </span>
              </span>
              <span className="row row-second row-in-hero-title row-next row-in-hero-title-indent">
                <span aria-hidden="true" className="g-grid">
                  <div className="shape-cell a-in-g-grid a-in-g-grid-circle"></div>
                  <div className="b a-in-g-grid b-in-g-grid"></div>
                  <div className="c a-in-g-grid c-in-g-grid"></div>
                  <div className="d a-in-g-grid d-in-g-grid"></div>
                </span>{" "}
                <span className="outline outline-in-hero-title">Sales</span>
              </span>
              <span className="row row-third row-in-hero-title row-next">
                <span>
                  Engin<span className="neon neon-in-hero-title">e.</span>
                </span>
                <div className="arrow-line"></div>
                <a
                  href="#work"
                  aria-label="Explore tools"
                  className="badge-rot badge-rot-in-hero badge-rot-in-hero-marker w-inline-block"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 200"
                    className="txt txt-in-badge-rot txt-in-badge-rot-adaptive"
                  >
                    <defs>
                      <path
                        d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
                        id="ringHero"
                      ></path>
                    </defs>
                    <text
                      style={{ fontSize: 19 }}
                      className="txt-text ring-text ring-text-size"
                    >
                      <textPath
                        lengthAdjust="spacing"
                        textLength="496"
                        href="#ringHero"
                      >
                        EXPLORE TOOLS ✦ EXPLORE TOOLS ✦
                      </textPath>
                    </text>
                  </svg>
                  <span className="core core-in-badge-rot core-in-badge-hero">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="core-svg core-svg-sized core-svg-in-hero"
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
              </span>
            </h1>
            <p className="hero-lede">
              Find leads, write personal emails and book meetings. NOVA AI keeps
              every follow-up on track.
            </p>
            <aside aria-label="NOVA sales tools" className="reel">
              <span aria-hidden="true" className="ribbon ribbon-in-reel">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 100 100"
                  className="ribbon-svg ribbon-svg-sized"
                >
                  <path
                    fill="currentColor"
                    d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                  ></path>
                </svg>
              </span>
              <div className="media media-in-reel">
                <img
                  src="/nova/hero.png"
                  alt="Sales representative wearing a headset"
                  className="media-img media-img-cover"
                  loading="eager"
                />
                <span className="tag tag-in-reel">
                  <div className="tag-i tag-i-dot"></div>NOVA AI
                </span>
              </div>
              <div className="meta meta-in-reel">
                <a
                  href="#work"
                  aria-label="See sales tools"
                  className="play w-inline-block"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="play-svg play-svg-sized"
                  >
                    <path fill="currentColor" d="M7 4.5v15l13-7.5z"></path>
                  </svg>
                </a>
                <div>
                  <strong className="meta-strong meta-strong-text">
                    See the sales tools
                  </strong>
                  <span className="meta-span meta-span-note">
                    From leads to meetings
                  </span>
                </div>
              </div>
            </aside>
          </div>
          <div className="hero-foot">
            <div className="follow">
              <span className="follow-span follow-span-spaced">
                Explore NOVA
              </span>
              <a
                href="#studio"
                className="follow-a follow-a-pill follow-a-interactive"
              >
                Overview
              </a>
              <a
                href="#services"
                className="follow-a follow-a-pill follow-a-interactive"
              >
                Features
              </a>
              <a
                href="#faq"
                className="follow-a follow-a-pill follow-a-interactive"
              >
                FAQ
              </a>
            </div>
            <div className="proof">
              <div className="avatars">
                <Portrait
                  person={1}
                  className="avatars-img avatars-img-round avatars-img-first"
                />
                <Portrait
                  person={2}
                  className="avatars-img avatars-img-round avatars-img-first"
                />
                <Portrait
                  person={3}
                  className="avatars-img avatars-img-round avatars-img-first"
                />
                <Portrait
                  person={4}
                  className="avatars-img avatars-img-round avatars-img-first"
                />
              </div>
              <div>
                <strong className="proof-strong proof-strong-text">
                  Built for sales teams
                </strong>
                <span className="proof-span proof-span-note proof-span-balanced">
                  From first email to booked demo
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Overview() {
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
function Services() {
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
function Tools() {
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
function Process() {
  return (
    <>
      <section
        id="process"
        aria-labelledby="process-title"
        className="section is-dark crosshatch"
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
              <span>How it works</span>
              <span className="n n-in-eyebrow">/ 04</span>
            </span>
            <div>
              <h2 id="process-title" className="heading-2">
                From a lead to a meeting{" "}
                <span className="fade fade-in-heading fade-dark">
                  in four steps.
                </span>
              </h2>
            </div>
          </div>
          <div className="steps">
            <svg
              aria-hidden="true"
              viewBox="0 0 1560 468"
              preserveAspectRatio="none"
              className="process-curve"
            >
              <path
                strokeLinecap="round"
                strokeWidth="1.5"
                strokeOpacity=".55"
                d="M0.0 23.8 C63.5 30.2 261.7 46.3 381.0 62.0 C500.3 77.7 604.3 99.3 716.0 118.0 C827.7 136.7 939.3 155.3 1051.0 174.0 C1162.7 192.7 1301.2 217.8 1386.0 230.0 C1470.8 242.2 1531.0 244.5 1560.0 247.5"
                vectorEffect="non-scaling-stroke"
                className="process-line"
              ></path>
            </svg>
            <article className="step fx step-stair">
              <span className="num num-in-step">01</span>
              <h3 className="heading-3 subtitle-in-step">Find</h3>
              <span className="wk wk-in-step">Prospecting</span>
              <p className="step-p step-p-note">
                Choose the companies you want to reach.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Target audience
                </li>
                <li className="step-li step-li-marker step-li-row">
                  Lead import
                </li>
              </ul>
            </article>
            <article className="step fx step-in-steps step-stair step-stair-deep">
              <span className="num num-in-step">02</span>
              <h3 className="heading-3 subtitle-in-step">Write</h3>
              <span className="wk wk-in-step">Message Crafter</span>
              <p className="step-p step-p-note">
                Give NOVA your offer and review the draft.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Subject line
                </li>
                <li className="step-li step-li-marker step-li-row">
                  Personal copy
                </li>
              </ul>
            </article>
            <article className="step fx step-second step-stair">
              <span className="num num-in-step">03</span>
              <h3 className="heading-3 subtitle-in-step">Send</h3>
              <span className="wk wk-in-step">Campaigns</span>
              <p className="step-p step-p-note">
                Pick a mailbox, a list and a send time.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Email sequence
                </li>
                <li className="step-li step-li-marker step-li-row">
                  Follow-ups
                </li>
              </ul>
            </article>
            <article className="step fx step-third step-stair step-stair-deep">
              <span className="num num-in-step">04</span>
              <h3 className="heading-3 subtitle-in-step">Respond</h3>
              <span className="wk wk-in-step">Reply queue</span>
              <p className="step-p step-p-note">
                Answer questions or arrange a demo.
              </p>
              <ul role="list" className="step-ul step-ul-stack">
                <li className="step-li step-li-marker step-li-row">
                  Call requests
                </li>
                <li className="step-li step-li-marker step-li-row">Meetings</li>
              </ul>
            </article>
          </div>
          <div className="process-foot">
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
            <p className="process-foot-p process-foot-p-muted">
              Review each step in your workspace. You choose when NOVA can act
              and when your team takes over.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
function Belief() {
  return (
    <>
      <section id="belief" aria-labelledby="flare-title" className="nova-approach">
        <div className="flare-stage">
          <div aria-hidden="true" className="nova-fill"></div>
          <div className="nova-eyebrow">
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
              <span>Our approach</span>
            </span>
          </div>
          <p id="flare-title" className="nova-words">
            <span>Every reply deserves a </span>
            <span className="hl hl-in-nova-words">next step.</span>
            <span> Let NOVA handle the routine work so your team can </span>
            <span className="hl hl-in-nova-words">listen closely</span>
            <span> and respond in context.</span>
          </p>
          <div aria-hidden="true" className="nova-star">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100 100"
              className="nova-star-svg nova-star-svg-sized"
            >
              <path
                fill="currentColor"
                d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
              ></path>
            </svg>
          </div>
          <div className="nova-end">
            <h2 className="display display-in-nova-end">
              <span>Find.</span>
              <br />
              <span className="display-span display-span-outline">Engage.</span>
              <br />
              <span>Follow up.</span>
            </h2>
            <p className="nova-end-p nova-end-p-text">
              An email, a phone call or a pause. The right move depends on the
              reply.
            </p>
            <a
              data-wf--button--variant="ink"
              href="#work"
              className="btn w-inline-block"
            >
              <div aria-hidden="true" className="sig"></div>
              <span className="label label-in-btn">
                <span className="label-span label-span-smooth">
                  Explore the tools
                </span>
                <span
                  aria-hidden="true"
                  className="label-span label-span-smooth label-span-next"
                >
                  Explore the tools
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
function Numbers() {
  return (
    <>
      <section aria-label="Platform capabilities" className="section is-dark">
        <div className="container">
          <div className="stats">
            <div className="stat fx is-in">
              <div className="stat-strong stat-strong-title">
                1<span className="stat-em stat-em-neon">+4</span>
              </div>
              <div className="rule rule-in-stat"></div>
              <p className="stat-p stat-p-note">
                First email plus follow-up drafts
              </p>
              <div aria-hidden="true" className="viz viz-area">
                <div className="plot plot-in-viz">
                  <svg
                    preserveAspectRatio="none"
                    viewBox="0 0 300 100"
                    className="viz-svg viz-svg-cover viz-svg-area viz-svg-in"
                  >
                    <path
                      d="M0 98 L7.5 97.5 L15 97 L22.5 96.4 L30 95.9 L37.5 95.2 L45 94.6 L52.5 93.8 L60 93.1 L67.5 92.3 L75 91.4 L82.5 90.5 L90 89.5 L97.5 88.4 L105 87.3 L112.5 86.1 L120 84.8 L127.5 83.4 L135 82 L142.5 80.4 L150 78.7 L157.5 76.9 L165 75 L172.5 73 L180 70.9 L187.5 68.5 L195 66.1 L202.5 63.5 L210 60.7 L217.5 57.7 L225 54.5 L232.5 51.1 L240 47.4 L247.5 43.5 L255 39.4 L262.5 35 L270 30.3 L277.5 25.2 L285 19.9 L292.5 14.1 L300 8"
                      className="ln ln-in-viz-area"
                    ></path>
                  </svg>
                  <div className="pt pt-in-viz-area pt-in"></div>
                </div>
                <div className="cap cap-in-viz">
                  <span>Draft</span>
                  <span>Follow-up</span>
                </div>
              </div>
            </div>
            <div className="stat fx is-in stat-nth-child-even">
              <div className="stat-strong stat-strong-title">
                0<span className="stat-em stat-em-neon">2</span>
              </div>
              <div className="rule rule-in-stat"></div>
              <p className="stat-p stat-p-note">Ways to reach a prospect</p>
              <div aria-hidden="true" className="viz viz-vs">
                <div className="plot plot-in-viz plot-in-viz-vs">
                  <div className="bar">
                    <span className="bar-span bar-span-row">
                      Write<b className="bar-b bar-b-bone">Email</b>
                    </span>
                    <div className="bar-i bar-i-pill bar-i-marker bar-i-in"></div>
                  </div>
                  <div className="bar is-on">
                    <span className="bar-span bar-span-row">
                      Talk<b className="bar-b bar-b-bone">Call</b>
                    </span>
                    <div className="bar-i bar-i-pill bar-i-marker bar-i-on bar-i-in bar-i-in-grown"></div>
                  </div>
                </div>
                <div className="cap cap-in-viz">
                  <span className="cap-span cap-span-in-compare">
                    Outreach channels
                  </span>
                  <span className="cap-span cap-span-in-compare">02</span>
                </div>
              </div>
            </div>
            <div className="stat fx is-in">
              <div className="stat-strong stat-strong-title">
                0<span className="stat-em stat-em-neon">3</span>
              </div>
              <div className="rule rule-in-stat"></div>
              <p className="stat-p stat-p-note">
                Levels of control over outbound actions
              </p>
              <div aria-hidden="true" className="viz viz-line">
                <div className="plot plot-in-viz">
                  <svg
                    preserveAspectRatio="none"
                    viewBox="0 0 100 100"
                    className="viz-svg viz-svg-cover viz-svg-line viz-svg-line-in"
                  >
                    <polyline
                      points="0,83.09 9.09,80.18 18.18,77.64 27.27,74.36 36.36,68.55 45.45,64.18 54.55,57.64 63.64,47.45 72.73,37.64 81.82,27.09 90.91,17.64 100,6"
                      className="ln ln-in-viz-line"
                    ></polyline>
                  </svg>
                  <div className="viz-line-i viz-point viz-point-pulse viz-point-december viz-line-i-in"></div>
                </div>
                <div className="cap cap-in-viz">
                  <span>Manual</span>
                  <span>Auto</span>
                </div>
              </div>
            </div>
            <div className="stat fx is-in stat-nth-child-even">
              <div className="stat-strong stat-strong-title">
                0<span className="stat-em stat-em-neon">5</span>
              </div>
              <div className="rule rule-in-stat"></div>
              <p className="stat-p stat-p-note">
                Workspace roles for sales and marketing
              </p>
              <div aria-hidden="true" className="viz viz-dots">
                <div className="plot plot-in-viz plot-in-viz-dots">
                  <div className="viz-dots-i viz-dot viz-dot-delay-third viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fourth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fifth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-sixth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-seventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eighth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-ninth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-tenth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eleventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-twelfth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-third viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fourth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fifth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-sixth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-seventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eighth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-ninth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-tenth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eleventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-twelfth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-third viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fourth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fifth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-sixth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-seventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eighth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-ninth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-tenth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eleventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-twelfth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-third viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fourth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fifth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-sixth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-seventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eighth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-ninth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-tenth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eleventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-twelfth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-third viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fourth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-fifth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-sixth viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-seventh viz-dots-i-in"></div>
                  <div className="viz-dots-i viz-dot viz-dot-delay-eighth viz-dots-i-in"></div>
                  <div className="off viz-dot off-in-viz-dots viz-dot-delay-ninth viz-dots-i-in"></div>
                  <div className="off viz-dot off-in-viz-dots viz-dot-delay-tenth viz-dots-i-in"></div>
                  <div className="off viz-dot off-in-viz-dots viz-dot-delay-eleventh viz-dots-i-in"></div>
                  <div className="off viz-dot off-in-viz-dots viz-dot-delay-twelfth viz-dots-i-in"></div>
                </div>
                <div className="cap cap-in-viz">
                  <span className="cap-span cap-span-in-dots">
                    Shared access
                  </span>
                  <span className="cap-span cap-span-in-dots">Roles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Replies() {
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
function Audiences() {
  return (
    <>
      <section
        id="team"
        aria-labelledby="team-title"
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
              <span>Who it’s for</span>
            </span>
            <div>
              <h2 id="team-title" className="heading-2">
                One workspace for{" "}
                <span className="fade fade-in-heading fade-dark">
                  the whole team.
                </span>
              </h2>
            </div>
          </div>
          <div className="team">
            <article className="person">
              <div
                data-px=""
                className="media el-figure-x media-in-person media-in-person-shade"
              >
                <Portrait
                  person={1}
                  className="el-img el-img-cover el-img-in-team"
                />
              </div>
              <div className="plus plus-in-person">
                <span className="plus-mark p-in-plus">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="p-svg p-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <a
                  href="#services"
                  aria-label="Explore features"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"✦"}</span>
                </a>
                <a
                  href="#work"
                  aria-label="See the tools"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"+"}</span>
                </a>
                <a
                  aria-label="Create account"
                  href={appUrl + "/signup"}
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plus-svg plus-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M3 6h5.5c2 0 3.3 1 3.3 2.7 0 1.1-.6 1.9-1.5 2.2 1.2.3 2 1.3 2 2.6 0 2-1.5 3.1-3.7 3.1H3zm2.6 2.1v2.2h2.5c.8 0 1.2-.4 1.2-1.1s-.5-1.1-1.3-1.1zm0 4.2v2.5h2.7c.9 0 1.4-.5 1.4-1.3s-.5-1.2-1.4-1.2zM14.5 7h5v1.3h-5zM17 9.4c2.4 0 3.8 1.7 3.6 4.3h-5.3c.1 1.2.8 1.8 1.8 1.8.7 0 1.2-.3 1.4-.8h2c-.4 1.6-1.7 2.5-3.5 2.5-2.3 0-3.8-1.5-3.8-3.9s1.6-3.9 3.8-3.9zm-1.7 3h3.3c-.1-1-.7-1.5-1.6-1.5s-1.6.6-1.7 1.5z"
                    ></path>
                  </svg>
                </a>
              </div>
              <div className="label fx fx-photo label-in-person">
                <div>
                  <strong className="label-strong label-strong-title">
                    Founders
                  </strong>
                  <span className="label-span label-span-text">
                    Find new customers
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="idx label-span-text idx-in-person"
                >
                  01
                </span>
              </div>
            </article>
            <article className="person person-in-team">
              <div
                data-px=""
                className="media el-figure-x media-in-person media-in-person-shade"
              >
                <Portrait
                  person={2}
                  className="el-img el-img-cover el-img-in-team"
                />
              </div>
              <div className="plus plus-in-person">
                <span className="plus-mark p-in-plus">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="p-svg p-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <a
                  href="#services"
                  aria-label="Explore features"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"✦"}</span>
                </a>
                <a
                  href="#work"
                  aria-label="See the tools"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"+"}</span>
                </a>
                <a
                  aria-label="Create account"
                  href={appUrl + "/signup"}
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plus-svg plus-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M3 6h5.5c2 0 3.3 1 3.3 2.7 0 1.1-.6 1.9-1.5 2.2 1.2.3 2 1.3 2 2.6 0 2-1.5 3.1-3.7 3.1H3zm2.6 2.1v2.2h2.5c.8 0 1.2-.4 1.2-1.1s-.5-1.1-1.3-1.1zm0 4.2v2.5h2.7c.9 0 1.4-.5 1.4-1.3s-.5-1.2-1.4-1.2zM14.5 7h5v1.3h-5zM17 9.4c2.4 0 3.8 1.7 3.6 4.3h-5.3c.1 1.2.8 1.8 1.8 1.8.7 0 1.2-.3 1.4-.8h2c-.4 1.6-1.7 2.5-3.5 2.5-2.3 0-3.8-1.5-3.8-3.9s1.6-3.9 3.8-3.9zm-1.7 3h3.3c-.1-1-.7-1.5-1.6-1.5s-1.6.6-1.7 1.5z"
                    ></path>
                  </svg>
                </a>
              </div>
              <div className="label fx fx-photo label-in-person">
                <div>
                  <strong className="label-strong label-strong-title">
                    Marketers
                  </strong>
                  <span className="label-span label-span-text">
                    Manage campaigns
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="idx label-span-text idx-in-person"
                >
                  02
                </span>
              </div>
            </article>
            <article className="person">
              <div
                data-px=""
                className="media el-figure-x media-in-person media-in-person-shade"
              >
                <Portrait
                  person={3}
                  className="el-img el-img-cover el-img-in-team"
                />
              </div>
              <div className="plus plus-in-person">
                <span className="plus-mark p-in-plus">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="p-svg p-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <a
                  href="#services"
                  aria-label="Explore features"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"✦"}</span>
                </a>
                <a
                  href="#work"
                  aria-label="See the tools"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"+"}</span>
                </a>
                <a
                  aria-label="Create account"
                  href={appUrl + "/signup"}
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plus-svg plus-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M3 6h5.5c2 0 3.3 1 3.3 2.7 0 1.1-.6 1.9-1.5 2.2 1.2.3 2 1.3 2 2.6 0 2-1.5 3.1-3.7 3.1H3zm2.6 2.1v2.2h2.5c.8 0 1.2-.4 1.2-1.1s-.5-1.1-1.3-1.1zm0 4.2v2.5h2.7c.9 0 1.4-.5 1.4-1.3s-.5-1.2-1.4-1.2zM14.5 7h5v1.3h-5zM17 9.4c2.4 0 3.8 1.7 3.6 4.3h-5.3c.1 1.2.8 1.8 1.8 1.8.7 0 1.2-.3 1.4-.8h2c-.4 1.6-1.7 2.5-3.5 2.5-2.3 0-3.8-1.5-3.8-3.9s1.6-3.9 3.8-3.9zm-1.7 3h3.3c-.1-1-.7-1.5-1.6-1.5s-1.6.6-1.7 1.5z"
                    ></path>
                  </svg>
                </a>
              </div>
              <div className="label fx fx-photo label-in-person">
                <div>
                  <strong className="label-strong label-strong-title">
                    Sales reps
                  </strong>
                  <span className="label-span label-span-text">
                    Follow up on leads
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="idx label-span-text idx-in-person"
                >
                  03
                </span>
              </div>
            </article>
            <article className="person person-in-team">
              <div
                data-px=""
                className="media el-figure-x media-in-person media-in-person-shade"
              >
                <Portrait
                  person={4}
                  className="el-img el-img-cover el-img-in-team"
                />
              </div>
              <div className="plus plus-in-person">
                <span className="plus-mark p-in-plus">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="p-svg p-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <a
                  href="#services"
                  aria-label="Explore features"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"✦"}</span>
                </a>
                <a
                  href="#work"
                  aria-label="See the tools"
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <span aria-hidden="true">{"+"}</span>
                </a>
                <a
                  aria-label="Create account"
                  href={appUrl + "/signup"}
                  className="plus-a plus-a-round plus-a-last plus-a-interactive w-inline-block"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="plus-svg plus-svg-sized"
                  >
                    <path
                      fill="currentColor"
                      d="M3 6h5.5c2 0 3.3 1 3.3 2.7 0 1.1-.6 1.9-1.5 2.2 1.2.3 2 1.3 2 2.6 0 2-1.5 3.1-3.7 3.1H3zm2.6 2.1v2.2h2.5c.8 0 1.2-.4 1.2-1.1s-.5-1.1-1.3-1.1zm0 4.2v2.5h2.7c.9 0 1.4-.5 1.4-1.3s-.5-1.2-1.4-1.2zM14.5 7h5v1.3h-5zM17 9.4c2.4 0 3.8 1.7 3.6 4.3h-5.3c.1 1.2.8 1.8 1.8 1.8.7 0 1.2-.3 1.4-.8h2c-.4 1.6-1.7 2.5-3.5 2.5-2.3 0-3.8-1.5-3.8-3.9s1.6-3.9 3.8-3.9zm-1.7 3h3.3c-.1-1-.7-1.5-1.6-1.5s-1.6.6-1.7 1.5z"
                    ></path>
                  </svg>
                </a>
              </div>
              <div className="label fx fx-photo label-in-person">
                <div>
                  <strong className="label-strong label-strong-title">
                    Agencies
                  </strong>
                  <span className="label-span label-span-text">
                    Work with creators
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="idx label-span-text idx-in-person"
                >
                  04
                </span>
              </div>
            </article>
          </div>
          <div className="team-foot">
            <p className="team-foot-p team-foot-p-text">
              Bring your{" "}
              <span className="team-foot-span team-foot-span-neon">
                sales and marketing team
              </span>{" "}
              together.
            </p>
            <a
              data-wf--button--variant="neon"
              href={appUrl + "/signup"}
              className="btn w-variant-2d0d1c72-56bb-6b48-4f32-e0df51790ce7 w-inline-block"
            >
              <div aria-hidden="true" className="sig"></div>
              <span className="label label-in-btn">
                <span className="label-span label-span-smooth">
                  Create account
                </span>
                <span
                  aria-hidden="true"
                  className="label-span label-span-smooth label-span-next"
                >
                  Create account
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
function Modes() {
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
function Integrations() {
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
function FAQ() {
  return (
    <>
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="section is-paper"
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
              <span>Questions</span>
            </span>
            <div>
              <h2 id="faq-title" className="heading-2">
                Before you{" "}
                <span className="fade fade-in-heading">get started.</span>
              </h2>
            </div>
          </div>
          <div className="faq">
            <div data-px="" className="faq-photo el-figure-x">
              <img
                src="/nova/overview.svg"
                alt=""
                className="el-img el-img-cover el-img-in-faq"
                loading="lazy"
              />
              <span className="cap cap-in-faq-photo">
                <div className="cap-i cap-i-dot"></div>Sample workspace
              </span>
            </div>
            <div className="qa-list">
              <div className="qa is-open">
                <div
                  aria-expanded="true"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q n-open">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized n-svg-open"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>What does NOVA AI do?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q pm-open">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a qa-a-open">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      NOVA brings lead research, email campaigns, phone calls
                      and meetings into a shared sales workspace.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>Can I approve messages before they go out?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      Yes. Choose AI Recommended mode to review proposed actions
                      before NOVA sends them.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>Can I bring my own leads?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      Yes. Import a CSV, map its columns to contact fields and
                      review your leads before starting outreach.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>What happens when a lead replies?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      NOVA can pause a follow-up sequence and flag replies for
                      review. Meeting and callback requests can go to your team.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <div
                  aria-expanded="false"
                  tabIndex="0"
                  role="button"
                  className="qa-q"
                >
                  <span className="n n-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 100 100"
                      className="n-svg n-svg-sized"
                    >
                      <path
                        fill="currentColor"
                        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                      ></path>
                    </svg>
                  </span>
                  <span>Do calls and meetings need extra setup?</span>
                  <span aria-hidden="true" className="pm pm-in-qa-q">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="pm-svg pm-svg-sized"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="none"
                        d="M12 4v16M4 12h16"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="qa-a">
                  <div className="qa-a-div qa-a-div-base">
                    <p className="qa-a-p qa-a-p-muted">
                      Yes. An admin needs to connect the relevant providers.
                      Calling uses Plivo, and scheduling supports Google
                      Calendar and Zoom.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa-more">
                <a
                  href={appUrl + "/login"}
                  className="call-line"
                >
                  <span className="ic ic-in-call-line">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="ic-svg ic-svg-in-call-line"
                    >
                      <path
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        stroke="currentColor"
                        fill="none"
                        d="M6.6 3h3l1.6 4.4-2 1.4a12 12 0 0 0 6 6l1.4-2L21 14.4v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3z"
                      ></path>
                    </svg>
                  </span>
                  <span>
                    <strong className="call-line-strong call-line-strong-text">
                      Already have an account?
                    </strong>
                    <small className="call-line-small call-line-small-note">
                      Sign in to your workspace
                    </small>
                  </span>
                </a>
                <a
                  data-wf--button--variant="ink"
                  href={appUrl + "/login"}
                  className="btn w-inline-block"
                >
                  <div aria-hidden="true" className="sig"></div>
                  <span className="label label-in-btn">
                    <span className="label-span label-span-smooth">
                      Log in
                    </span>
                    <span
                      aria-hidden="true"
                      className="label-span label-span-smooth label-span-next"
                    >
                      Log in
                    </span>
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
function QuickStart() {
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
function Contact() {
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
function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="news news-in-footer-top">
              <p className="news-p news-p-text">Bring sales and marketing together in your NOVA workspace.</p>
              <div className="news-form-block">
                <a href={appUrl + "/signup"} className="news-form news-form-row" style={{textDecoration: "none"}}>
                  <span className="news-input news-input-pill news-input-hint w-input" style={{display:"flex",alignItems:"center"}}>Get started with NOVA</span>
                  <span aria-hidden="true" className="news-button news-button-round w-button" style={{display:"grid",placeItems:"center"}}>→</span>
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
export default function Landing() {
  const [cssReady, setCssReady] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevTitle = document.title;
    const hadDark = html.classList.contains("dark");
    const prevWfPage = html.getAttribute("data-wf-page");
    const prevWfSite = html.getAttribute("data-wf-site");
    const prevHtmlOverflowX = html.style.getPropertyValue("overflow-x");
    const prevHtmlOverflowXPrio = html.style.getPropertyPriority("overflow-x");
    const prevHtmlOverflowY = html.style.getPropertyValue("overflow-y");
    const prevHtmlOverflowYPrio = html.style.getPropertyPriority("overflow-y");
    const prevBodyOverflowX = body.style.getPropertyValue("overflow-x");
    const prevBodyOverflowXPrio = body.style.getPropertyPriority("overflow-x");

    document.title = "NOVA AI — Sales Engine";
    html.classList.remove("dark");
    html.classList.add("w-mod-js");
    html.setAttribute("data-wf-page", "6b1708476e02ce5df9b0c2e1");
    html.setAttribute("data-wf-site", "6b1708456e02ce5df9b0c2b6");
    html.style.setProperty("overflow-x", "clip", "important");
    html.style.setProperty("overflow-y", "auto", "important");
    body.style.setProperty("overflow-x", "clip", "important");

    let cancelled = false;
    const addedScripts = [];

    const loadScripts = () => {
      if (cancelled || window.__novaLandingScriptsLoaded) return;
      window.__novaLandingScriptsLoaded = true;
      for (const file of NOVA_LANDING_SCRIPTS) {
        const script = document.createElement("script");
        script.async = false;
        script.src = "/nova/" + file;
        script.setAttribute("data-nova-landing", "true");
        if (file === "motion.js") {
          script.addEventListener(
            "load",
            () => {
              window.ScrollTrigger?.refresh();
              document.fonts?.ready?.then(() => {
                if (!cancelled) window.ScrollTrigger?.refresh();
              });
            },
            { once: true }
          );
        }
        document.body.appendChild(script);
        addedScripts.push(script);
      }
    };

    let link = document.querySelector('link[data-nova-landing="true"]');
    const createdLink = !link;
    if (!link) {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "/nova/layout.css";
      link.setAttribute("data-nova-landing", "true");
      document.head.appendChild(link);
    }

    const onCssLoad = () => {
      if (cancelled) return;
      setCssReady(true);
      requestAnimationFrame(() => loadScripts());
    };
    if (link.sheet) {
      onCssLoad();
    } else {
      link.addEventListener("load", onCssLoad, { once: true });
      link.addEventListener("error", onCssLoad, { once: true });
    }

    const menu = document.getElementById("menu");
    const button = document.getElementById("menuBtn");
    const close = () => {
      if (
        menu &&
        button &&
        getComputedStyle(menu).visibility === "visible" &&
        menu.getBoundingClientRect().bottom > 1
      ) {
        button.click();
      }
    };
    const onMenuClick = (event) => {
      if (event.target.closest("a")) close();
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
      if (event.target === button && ["Enter", " "].includes(event.key)) {
        event.preventDefault();
        button.click();
      }
    };
    menu?.addEventListener("click", onMenuClick);
    document.addEventListener("keydown", onKeyDown);

    if (window.location.hash) {
      setTimeout(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
      }, 150);
    }

    return () => {
      cancelled = true;
      menu?.removeEventListener("click", onMenuClick);
      document.removeEventListener("keydown", onKeyDown);
      document.title = prevTitle;
      html.classList.remove("w-mod-js");
      if (hadDark) html.classList.add("dark");
      if (prevWfPage === null) html.removeAttribute("data-wf-page");
      else html.setAttribute("data-wf-page", prevWfPage);
      if (prevWfSite === null) html.removeAttribute("data-wf-site");
      else html.setAttribute("data-wf-site", prevWfSite);
      if (prevHtmlOverflowX) html.style.setProperty("overflow-x", prevHtmlOverflowX, prevHtmlOverflowXPrio);
      else html.style.removeProperty("overflow-x");
      if (prevHtmlOverflowY) html.style.setProperty("overflow-y", prevHtmlOverflowY, prevHtmlOverflowYPrio);
      else html.style.removeProperty("overflow-y");
      if (prevBodyOverflowX) body.style.setProperty("overflow-x", prevBodyOverflowX, prevBodyOverflowXPrio);
      else body.style.removeProperty("overflow-x");
      if (createdLink && link) link.remove();
      for (const s of addedScripts) s.remove();
    };
  }, []);

  return (
    <div className="page-wrapper" style={{ visibility: cssReady ? "visible" : "hidden" }}>
      <Navigation />
      <main className="page-main">
        <Hero />
        <div aria-hidden="true" className="tapes">
          <div className="tape tape-neon">
            <div className="marquee">
              <div className="marquee-div marquee-div-row">
                <span className="item item-in-tape">Lead discovery</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-tape item-in-tape-outline">
                  Email campaigns
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">AI follow-ups</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-tape item-in-tape-outline">
                  Calls
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">Meetings</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
              </div>
              <div className="marquee-div marquee-div-row">
                <span className="item item-in-tape">Lead discovery</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-tape item-in-tape-outline">
                  Email campaigns
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">AI follow-ups</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-tape item-in-tape-outline">
                  Calls
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">Meetings</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-ink"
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
          <div className="tape tape-ink">
            <div className="marquee rev">
              <div className="marquee-div marquee-div-row">
                <span className="item o item-in-tape item-in-tape-outline item-in-tape-ink">
                  Find
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">Engage</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-tape item-in-tape-outline item-in-tape-ink">
                  Follow up
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">Measure</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
              </div>
              <div className="marquee-div marquee-div-row">
                <span className="item o item-in-tape item-in-tape-outline item-in-tape-ink">
                  Find
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">Engage</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item o item-in-tape item-in-tape-outline item-in-tape-ink">
                  Follow up
                </span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
                  >
                    <path
                      fill="currentColor"
                      d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
                    ></path>
                  </svg>
                </span>
                <span className="item item-in-tape">Measure</span>
                <span className="item item-in-tape">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="item-svg item-svg-sized item-svg-neon"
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
        </div>
        <Overview />
        <Services />
        <Tools />
        <Process />
        <Belief />
        <Numbers />
        <Replies />
        <Audiences />
        <Modes />
        <Integrations />
        <FAQ />
        <QuickStart />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
