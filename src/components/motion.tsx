"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { type LenisRef, ReactLenis, useLenis } from "lenis/react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/**
 * Smooth scrolling plus three page-wide behaviours:
 *   data-reveal         rises into place once, staggered with its neighbours
 *   data-drift="8"      a picture that slides by that percentage inside its frame
 *   data-stack          on phones, a pinned panel sinks back while the next one covers it
 */
export function Motion() {
  const lenis = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenis.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  useGSAP(() => {
    if (reducedMotion()) return;

    const waiting = gsap.utils
      .toArray<HTMLElement>("[data-reveal]")
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    gsap.set(waiting, { y: 32, opacity: 0 });
    ScrollTrigger.batch(waiting, {
      start: "top 98%",
      once: true,
      onEnter: (els) => {
        // After a jump from the menu, show what was skipped at once and stagger only what is on screen.
        const passed = els.filter((el) => el.getBoundingClientRect().bottom < 0);
        const visible = els.filter((el) => !passed.includes(el));
        if (passed.length) gsap.set(passed, { opacity: 1, clearProps: "transform" });
        if (visible.length)
          gsap.to(visible, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.08,
            clearProps: "transform",
          });
      },
    });

    gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
      const by = Number(el.dataset.drift);
      gsap.fromTo(
        el,
        { yPercent: -by, scale: 1 + by / 45 },
        {
          yPercent: by,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });

    gsap.matchMedia().add("(max-width: 1023px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-stack]");
      panels.slice(0, -1).forEach((panel, i) => {
        gsap.to(panel.firstElementChild, {
          scale: 0.86,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: panels[i + 1], start: "top bottom", end: "top top", scrub: true },
        });
      });
    });
  });

  return (
    <ReactLenis root options={{ autoRaf: false, anchors: true, lerp: 0.12 }} ref={lenis}>
      <ScrollTriggerSync />
    </ReactLenis>
  );
}
