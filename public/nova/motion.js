
/* Flarehaus — GSAP animations only (marquees, rotating badges, status pulse, image parallax, page entrance,
   scroll reveals, logo compaction, process curve). UI (menu, tabs, sliders, FAQ, filters) is native.
   See the Instructions page, "How to Edit GSAP Animations", for the Element Map. */
if (window.gsap) {
  /* ScrollTrigger + SplitText come from Site settings > GSAP; without them only the loops run */
  const hasST = typeof window.ScrollTrigger !== "undefined";
  const hasSplit = typeof window.SplitText !== "undefined";
  if (hasST) gsap.registerPlugin(ScrollTrigger);
  if (hasSplit) gsap.registerPlugin(SplitText);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    /* marquees: each track holds its set twice and slides -50% forever (.rev / .is-rev run the other way).
       The speed is always the same: touch, swipe and hover never change it. */
    const phone = window.matchMedia("(max-width: 479px)").matches;
    gsap.utils.toArray(".marquee").forEach((track) => {
      const rev = track.classList.contains("rev");
      const logos = track.classList.contains("marquee-in-p-logos-run");
      const dur = logos ? 36 : phone ? 24 : 42;
      gsap.fromTo(track, { xPercent: rev ? -50 : 0 }, { xPercent: rev ? 0 : -50, duration: dur, ease: "none", repeat: -1 });
    });
    /* the keyword band (.kw-track) loops through the native interaction "Signature - Keyword band loop" and never pauses on hover */
    /* phones: the cards are narrower, so that band runs at one steady, slightly higher speed */
    if (phone && gsap.utils.toArray(".kw-track").length) {
      let tries = 0;
      const steady = () => {
        const loops = gsap.utils.toArray(".kw-track").flatMap((t) => gsap.getTweensOf(t));
        if (!loops.length) { if (++tries < 20) gsap.delayedCall(0.25, steady); return; }
        loops.forEach((loop) => loop.timeScale(2));
      };
      gsap.delayedCall(0.25, steady);
    }

    /* rotating ring badges (the ones not tied to the scroll) */
    gsap.utils.toArray(".txt-in-badge-rot:not(.txt-in)").forEach((ring) => {
      gsap.to(ring, { rotation: 360, duration: 24, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
    });

    /* slow turning stars: strip stars, the 404 star and the large background star */
    [[".star-in-strip", 14], [".star-in-huge", 18], [".spinstar-in-ut", 40]].forEach(([star, turn]) => {
      const stars = gsap.utils.toArray(star);
      if (stars.length) gsap.to(stars, { rotation: 360, duration: turn, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
    });

    /* page entrance: runs once on load, in reading order. Large titles rise line by line out of a mask,
       then the intro text, buttons and facts, then the picture. Selectors that a page does not use are skipped. */
    const ease = "power3.out";
    const flat = (list) => list.flatMap((sel) => gsap.utils.toArray(sel));
    /* the mask is a clip that opens against the travel, so its lower edge stands still and letters like g and y stay whole */
    const lineFrom = { yPercent: 118, clipPath: "inset(-20% -10% 100% -10%)" };
    const lineTo = { yPercent: 0, clipPath: "inset(-20% -10% -18% -10%)", duration: 0.9, ease, clearProps: "transform,clipPath" };
    const blockFrom = { opacity: 0, y: 28 };
    const blockTo = { opacity: 1, y: 0, duration: 0.9, ease, clearProps: "transform,opacity" };
    /* pictures open from their lower edge upwards, with their own corner radius */
    const mediaClip = (cut) => (i, el) => "inset(" + cut + "% 0% 0% 0% round " + (gsap.getProperty(el, "borderTopLeftRadius", "px") || "0px") + ")";
    const mediaFrom = { clipPath: mediaClip(100) };
    const mediaTo = { clipPath: mediaClip(0), duration: 0.9, ease, clearProps: "clipPath" };
    /* a title with its own line spans uses them; any other title is split into lines, then put back as it was
       (autoSplit waits for the fonts and follows a resize, so the lines are always the real ones) */
    const raise = (title, delay) => {
      const rise = (lines, onComplete) => {
        gsap.set(title, { clearProps: "opacity" });
        return gsap.fromTo(lines, lineFrom, { ...lineTo, delay, stagger: 0.1, onComplete });
      };
      const own = title.querySelectorAll(".line-first, .line-second .w, .line-second .o-in-big, .count-in-big, .p-title-span-block");
      if (own.length || !hasSplit) return rise(own.length ? own : [title]);
      SplitText.create(title, { type: "lines", tag: "span", aria: "none", autoSplit: true, onSplit: (split) => rise(split.lines, () => split.revert()) });
    };

    const rows = gsap.utils.toArray(".hero-title .row");
    rows.forEach((row, i) => gsap.fromTo(row.querySelectorAll(":scope > :not(.hero-note, .arrow-line, .badge-rot)"), lineFrom, { ...lineTo, delay: i * 0.12, stagger: 0.06 }));
    gsap.utils.toArray(".pg-hero .pg-title, .p-hero .p-title, .pg-hero .art-title").forEach((title) => raise(title, 0));
    gsap.utils.toArray(".ut .huge > div").forEach((digit, i) => gsap.fromTo(digit, lineFrom, { ...lineTo, delay: i * 0.1 }));
    [[[".hero .reel", ".ut .star-in-huge", ".pg-hero .crumb", ".pg-hero .p-hello", ".p-hero .p-hello"], 0.1],
      [[".pg-hero .chip-in-pg-title", ".hero .hero-note", ".ut .ut-page-title"], 0.35],
      [[".pg-hero .lede", ".hero .hero-lede", ".p-hero .p-lede", ".pg-hero .art-meta", ".ut .ut-p"], 0.45],
      [[".p-hero .p-actions .btn", ".ut .acts .btn", ".pg-hero .pg-facts-div", ".pg-hero .badge-rot-in-side", ".pg-hero .side .form-block", ".pg-hero .cs-facts-div", ".pg-hero .ct-line", ".hero .badge-rot-in-hero"], 0.55],
      [[".pg-hero .ct-social", ".pg-hero .form-card", ".hero .meta-in-reel", ".hero .ribbon-in-reel", ".p-hero .p-proof", ".hero .follow", ".hero .proof"], 0.65],
      [[".p-hero .rb-tag", ".p-hero .rb-badge"], 0.8]
    ].forEach(([list, delay]) => {
      const els = flat(list);
      if (els.length) gsap.fromTo(els, blockFrom, { ...blockTo, delay, stagger: 0.07 });
    });
    const heroMedia = flat([".hero .media-in-reel"]);
    if (heroMedia.length) gsap.fromTo(heroMedia, mediaFrom, { ...mediaTo, delay: 0.25 });
    if (rows.length) gsap.fromTo(".hero .arrow-line", { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.9, ease, delay: 0.5, clearProps: "transform" });
    const ribbons = gsap.utils.toArray(".pg-ribbons-i");
    if (ribbons.length) gsap.from(ribbons, { scaleY: 0, transformOrigin: "50% 0%", duration: 1.4, ease, stagger: 0.15 });
    /* Home 2: the portrait stays rolled up until its own code (in the page settings) unfurls the three ribbons */
    flat([".p-hero .rb-media"]).forEach((el) => gsap.set(el, { clipPath: "inset(0% 0% 100% 0%)" }));
    /* the hero is held back by the native interaction "Page load - Hold hero" until this moment, so the finished text never flashes first */
    document.documentElement.classList.add("w-mod-ix3");

    /* "booking open" status dots: a soft green ring pulse */
    gsap.utils.toArray(".rb-tag-i-status, .slots-i-status").forEach((dot) => {
      gsap.to(dot, { boxShadow: "0 0 0 8px rgba(43, 178, 76, 0)", duration: 1.2, ease: "power2.inOut", yoyo: true, repeat: -1 });
    });

    if (!hasST) return;

    /* scroll-turned badges and star marks: turn with the page scroll */
    const turners = gsap.utils.toArray(".txt-in, [data-spin] svg.txt, [data-turn] svg");
    if (turners.length) ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => gsap.set(turners, { rotation: (self.scroll() * 0.18) % 360 }) });

    /* image parallax: the picture drifts inside its frame (frames carry data-px) */
    gsap.utils.toArray("[data-px]").forEach((frame) => {
      const img = frame.querySelector("img, svg.el-img");
      if (!img) return;
      gsap.fromTo(img, { yPercent: 6 }, { yPercent: -6, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* scroll reveals: every section arrives once, in reading order. Large titles and statements rise line by line,
       pictures open upwards, text blocks, rows and cards follow softly; cards in one row come one after another. */
    const titleSel = ".heading-2, .big.display, .me-big, .big-in-lead-split, .bl-feat-title, .intro-in-sd-body, .display-in-cta, .display-in-p-cta, .cs-quote-blockquote";
    const mediaSel = ".el-figure-x:not(.float-in-cta, .ab-portrait)";
    const blockSel = [".eyebrow", ".proj", ".bl-card", ".pr-card", ".person", ".step", ".plan", ".rs-card", ".of-card", ".stat", ".addon", ".rel-card", ".wk-card", ".jr-card", ".pk-card",
      ".cs-block", ".nb-item", ".aw-list > *", ".tl > *", ".sv-list > *", ".nt-list > *", ".qa-list > *", ".lic-list > *", ".tk-list > *", ".incl > *", ".mini-steps > *", ".stat-trio > *",
      ".fit > *", ".ab-checks > *", ".ab-stats > *", ".inc-list > *", ".blog-list .w-dyn-item", ".strip", ".chg", ".chan", ".cmp", ".glance", ".billing-wrap", ".book", ".vo-card",
      ".svc-tabs", ".copy-in-svc-pane", ".copy-in-lead-split", ".me-copy", ".of-body", ".filters", ".text-body > :not(.bl-feat-title)", ".hours", ".note-in-gal", ".side-in-post-feat", ".right-in-work-head",
      ".process-foot", ".team-foot", ".work-foot", ".star-mark", ".ab-portrait", ".float-in-cta", ".ab-badge", ".badge-rot-in-cta", ".blog-head .btn", ".rs-intro .btn", ".actions-in-cta", ".slots-in-cta",
      ".muted", ".lead", ".nl-copy > :not(.heading-2)", ".plans-note", ".sd-body-p", ".subtitle-in-sd-body", ".cs-quote > :not(.cs-quote-blockquote)"].join(", ");
    const allSel = [titleSel, mediaSel, blockSel].join(", ");
    const waiting = new Set(gsap.utils.toArray(allSel).filter((el) => el.closest(".page-main") && !el.closest(".nova-approach, .marquee, .kw-track, .pg-hero, .hero, .p-hero, .ut, .doc") && !el.parentElement.closest(allSel)));
    waiting.forEach((el) => gsap.set(el, el.matches(titleSel) ? { opacity: 0 } : el.matches(mediaSel) ? mediaFrom : blockFrom));
    let first = 0.5;
    ScrollTrigger.batch([...waiting], { start: "top 88%", once: true, onEnter: (batch) => {
      /* a card brings its whole row along, also when the cards stand at different heights */
      const group = batch.flatMap((el) => {
        const top = el.getBoundingClientRect().top;
        return el.matches(titleSel) ? [el] : [...el.parentElement.children].filter((n) => n === el || (waiting.has(n) && !n.matches(titleSel) && Math.abs(n.getBoundingClientRect().top - top) < 120));
      }).filter((el) => waiting.delete(el));
      let at = first;
      group.forEach((el) => {
        /* already scrolled past (anchor link, fast scroll): simply there, so it never holds up what is on screen */
        if (el.getBoundingClientRect().bottom < 0) { gsap.set(el, { clearProps: "opacity,transform,clipPath" }); return; }
        const title = el.matches(titleSel);
        if (title) raise(el, at);
        else gsap.to(el, { ...(el.matches(mediaSel) ? mediaTo : blockTo), delay: at });
        at = Math.min(at + (title ? 0.18 : 0.09), first + 0.7);
      });
    } });
    gsap.delayedCall(0.4, () => { first = 0; });
    /* tabs, filters and the FAQ change the page height: measure the sections below again */
    ScrollTrigger.observe({ target: ".page-main", type: "pointer", onClick: () => gsap.delayedCall(0.6, () => ScrollTrigger.refresh()) });

    /* navbar: past 80px the logo pill folds down to the star mark */
    const word = document.querySelector(".nav .word-in-logo");
    const logo = document.querySelector(".nav .logo-in-nav");
    const mark = document.querySelector(".nav .mark-in-logo");
    if (word && logo && mark) {
      const fold = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.out" } })
        .to(word, { maxHeight: 0, marginTop: 0, opacity: 0 }, 0)
        .to(logo, { paddingBottom: 18 }, 0)
        .to(mark, { marginTop: 12 }, 0);
      ScrollTrigger.create({ start: 80, end: "max", onEnter: () => fold.play(), onLeaveBack: () => fold.reverse() });
    }

    /* process: one smooth curve drawn through the step numbers, then swept in left to right, once, as soon as the step cards come into view */
    mm.add("(min-width: 992px)", () => {
      const curve = document.querySelector(".process-curve");
      const path = curve && curve.querySelector("path");
      if (!path) return;
      const draw = () => {
        const box = curve.getBoundingClientRect();
        const pts = gsap.utils.toArray(".steps .num").map((n) => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
        if (!box.width || pts.length < 2) return;
        const dy = (pts[1][1] - pts[0][1]) / (pts[1][0] - pts[0][0]);
        pts.unshift([0, pts[0][1] - pts[0][0] * dy * 0.6]);
        const last = pts[pts.length - 1];
        pts.push([box.width, last[1] + (box.width - last[0]) * dy * 0.6]);
        const f = gsap.utils.snap(0.1);
        let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
          d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
        }
        gsap.set(curve, { attr: { viewBox: `0 0 ${f(box.width)} ${f(box.height)}` } });
        gsap.set(path, { attr: { d } });
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len });
      };
      draw();
      ScrollTrigger.create({ trigger: curve, onRefresh: draw });
      gsap.fromTo(path, { strokeDashoffset: () => path.getTotalLength() }, { strokeDashoffset: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".steps", start: "top 85%", once: true, invalidateOnRefresh: true } });
    });
  });
  // This timeline replaces the Webflow scroll interaction for Our Approach.
  // The CSS sticky stage supplies the pin, so no spacer is inserted.
  const approach = document.querySelector("#belief");
  if (approach && hasST && hasSplit) {
    mm.add({
      motion: "(prefers-reduced-motion: no-preference)",
      phone: "(max-width: 767px)",
      wide: "(min-width: 768px)"
    }, (context) => {
      if (!context.conditions.motion) return;

      const text = approach.querySelector(".nova-words");
      const label = approach.querySelector(".nova-eyebrow");
      const star = approach.querySelector(".nova-star");
      const fill = approach.querySelector(".nova-fill");
      const end = approach.querySelector(".nova-end");
      const split = SplitText.create(text, { type: "words", tag: "span", aria: "auto" });

      // Keep the last word visible before the fade even if the copy changes.
      const stagger = Math.min(0.017, 0.39 / Math.max(1, split.words.length - 1));
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          id: "nova-approach",
          trigger: approach,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        }
      });
      timeline
        .fromTo(split.words, { opacity: 0.16 }, { opacity: 1, duration: 0.03, stagger }, 0.04)
        .to([text, label], { opacity: 0, duration: 0.10 }, 0.48)
        .fromTo(star, { scale: 0, rotation: 0 }, {
          scale: 1, rotation: 180, ease: "power2.inOut", duration: 0.12
        }, 0.50)
        .to(star, {
          scale: context.conditions.phone ? 36 : 75,
          rotation: 450, ease: "power2.inOut", duration: 0.24
        }, 0.62)
        .to(fill, { opacity: 1, duration: 0.10 }, 0.80)
        .to(end, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.10 }, 0.86)
        .set(end, { pointerEvents: "auto" }, 0.89)
        .to({}, { duration: 0.04 }, 0.96);

      return () => split.revert();
    });
  }
} else document.documentElement.classList.add("w-mod-ix3");
