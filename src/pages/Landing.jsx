import React, { useEffect, useState } from "react";
import { NOVA_LANDING_SCRIPTS } from "../components/landing/landingConfig";
import Navigation from "../components/landing/Navigation";
import Hero from "../components/landing/Hero";
import Overview from "../components/landing/Overview";
import Services from "../components/landing/Services";
import Tools from "../components/landing/Tools";
import Process from "../components/landing/Process";
import Belief from "../components/landing/Belief";
import Numbers from "../components/landing/Numbers";
import Replies from "../components/landing/Replies";
import Audiences from "../components/landing/Audiences";
import Modes from "../components/landing/Modes";
import Integrations from "../components/landing/Integrations";
import FAQ from "../components/landing/FAQ";
import QuickStart from "../components/landing/QuickStart";
import Contact from "../components/landing/Contact";
import Footer from "../components/landing/Footer";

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
      <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="nova-accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--nova-gradient-start)" />
            <stop offset="100%" stopColor="var(--nova-gradient-end)" />
          </linearGradient>
        </defs>
      </svg>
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

