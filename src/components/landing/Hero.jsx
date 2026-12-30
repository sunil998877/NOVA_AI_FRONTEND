import React from "react";
import { Portrait } from "./landingConfig";

export default function Hero() {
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
