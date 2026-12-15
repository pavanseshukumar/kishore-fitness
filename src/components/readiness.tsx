"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, reducedMotion } from "@/lib/gsap";

const R = 92;
const ARC = 2 * Math.PI * R;
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

const sets = [
  { lift: "Back squat", reps: "5 sets of 5", from: 70, to: 100 },
  { lift: "Romanian deadlift", reps: "3 sets of 8", from: 55, to: 80 },
  { lift: "Split squat", reps: "3 sets of 10", from: 15, to: 25 },
];

export function Readiness() {
  const root = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    if (reducedMotion()) {
      const id = requestAnimationFrame(() => setP(1));
      return () => cancelAnimationFrame(id);
    }
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      // Hold briefly at both ends so each state can be read.
      onUpdate: ({ progress }) =>
        setP(Math.round(Math.min(1, Math.max(0, (progress - 0.12) / 0.74)) * 100) / 100),
    });
    return () => st.kill();
  }, []);

  const score = Math.round(mix(34, 91, p));
  const sleep = Math.round(mix(295, 490, p) / 5) * 5;
  const heart = Math.round(mix(66, 53, p));
  const verdict = score < 50 ? "Keep it light" : score < 75 ? "Train as planned" : "Go heavy";

  return (
    <section ref={root} className="relative h-[240svh] bg-black motion-reduce:h-auto">
      <div className="sticky top-0 grid h-svh min-h-[36rem] grid-rows-[minmax(0,1fr)_auto] overflow-hidden lg:grid-cols-12 lg:grid-rows-1">
        <div className="relative overflow-hidden lg:col-span-5">
          <Image
            src="/images/readiness.jpg"
            alt="An athlete pausing between sets in low light"
            fill
            sizes="(max-width: 1023px) 100vw, 42vw"
            className="object-cover object-[50%_32%]"
            style={{ transform: `scale(${mix(1.16, 1, p)})`, filter: `brightness(${mix(0.6, 1.15, p)})` }}
          />
        </div>

        <div className="flex flex-col justify-center gap-5 px-edge py-5 md:gap-10 md:py-10 lg:col-span-7 lg:gap-12 lg:pl-[5vw]">
          <div>
            <h2 className="display text-head">Slept badly? Lift lighter</h2>
            <p className="mt-4 max-w-[46ch] md:mt-6">
              Before each session Kishore checks how you recovered, then sets the weights. Here is the same
              workout after a short night and a full one.
            </p>
          </div>

          <div data-ui className="grid items-center gap-x-10 gap-y-5 sm:grid-cols-[auto_1fr]">
            <div className="flex items-center gap-6 sm:block">
              <div className="relative size-20 sm:size-40 lg:size-52">
                <svg viewBox="0 0 200 200" className="size-full -rotate-90" aria-hidden="true">
                  <circle cx="100" cy="100" r={R} fill="none" strokeWidth="15" className="stroke-coal" />
                  <circle
                    cx="100"
                    cy="100"
                    r={R}
                    fill="none"
                    strokeWidth="15"
                    strokeDasharray={ARC}
                    strokeDashoffset={ARC * (1 - score / 100)}
                    className={score < 50 ? "stroke-red" : "stroke-white"}
                  />
                </svg>
                <p className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="display text-lead tabular-nums lg:text-head">{score}%</span>
                  <span className="hidden text-small sm:block">recovered</span>
                </p>
              </div>
              <p className="text-lead font-semibold sm:hidden">{verdict}</p>
            </div>

            <div>
              <p className="hidden text-lead font-semibold sm:block">{verdict}</p>
              <p className="text-small tabular-nums sm:mt-1">
                Slept {Math.floor(sleep / 60)} h {String(sleep % 60).padStart(2, "0")} min, resting heart rate{" "}
                {heart}. Example figures.
              </p>
              <ul className="mt-3 grid gap-1.5 md:mt-5">
                {sets.map((s) => (
                  <li
                    key={s.lift}
                    className="flex items-center justify-between gap-4 bg-coal px-4 py-2 lg:py-3.5"
                  >
                    <span>
                      <span className="font-semibold">{s.lift}</span>
                      <span className="ml-2 text-small whitespace-nowrap text-ash lg:ml-0 lg:block">
                        {s.reps}
                      </span>
                    </span>
                    <span className="display text-lead whitespace-nowrap tabular-nums">
                      {Math.round(mix(s.from, s.to, p) / 2.5) * 2.5}
                      <span className="ml-1 normal-case">kg</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
