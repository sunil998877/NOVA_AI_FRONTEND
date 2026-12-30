import React from "react";
import { appUrl, Portrait } from "./landingConfig";

export default function Audiences() {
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
