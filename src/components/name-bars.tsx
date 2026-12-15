"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { letterPath } from "@/lib/letterforms";
import { letters } from "@/lib/week";

const W0 = 1400;
const H0 = 560;

type Props = {
  /** Height of each letter, 0 to 1. */
  loads: number[];
  active?: number | null;
  className?: string;
  /** Play the rise-from-the-floor entrance on first paint. */
  rise?: boolean;
  /** Grow from `loads` to full height as the word scrolls into view. */
  growOnScroll?: boolean;
};

export function NameBars({ loads, active = null, className = "", rise, growOnScroll }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const size = useRef({ w: W0, h: H0 });
  const now = useRef([...loads]);
  const key = loads.join();

  const draw = useRef(() => {
    const { w, h } = size.current;
    paths.current.forEach((el, i) => el?.setAttribute("d", letterPath(i, w, now.current[i] * h, h)));
  });

  // Match the drawing to its box, so strokes are never distorted.
  useEffect(() => {
    const el = svg.current!;
    const ro = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      size.current = { w: width, h: height };
      el.setAttribute("viewBox", `0 0 ${width} ${height}`);
      draw.current();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Move to new loads.
  useEffect(() => {
    const target = key.split(",").map(Number);
    const values = now.current;
    if (reducedMotion()) {
      target.forEach((v, i) => (values[i] = growOnScroll ? 1 : v));
      draw.current();
      return;
    }
    if (growOnScroll) {
      const st = ScrollTrigger.create({
        trigger: svg.current,
        start: "top 95%",
        end: "bottom 100%",
        scrub: true,
        onUpdate: ({ progress }) => {
          target.forEach((v, i) => (values[i] = v + (1 - v) * progress));
          draw.current();
        },
      });
      return () => st.kill();
    }
    const tween = gsap.to(values, {
      ...Object.fromEntries(target.map((v, i) => [i, v])),
      duration: 0.8,
      ease: "expo.out",
      onUpdate: () => draw.current(),
    });
    return () => {
      tween.kill();
    };
  }, [key, growOnScroll]);

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${W0} ${H0}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block overflow-visible ${className}`}
    >
      {letters.map((letter, i) => (
        <path
          key={letter}
          ref={(el) => {
            paths.current[i] = el;
          }}
          d={letterPath(i, W0, loads[i] * H0, H0)}
          className={`transition-[fill] duration-200 ${rise ? "rise" : ""} ${active === i ? "fill-red" : "fill-current"}`}
          style={rise ? { animationDelay: `${150 + i * 70}ms` } : undefined}
        />
      ))}
    </svg>
  );
}
