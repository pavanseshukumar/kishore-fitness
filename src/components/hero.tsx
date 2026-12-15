"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { NameBars } from "@/components/name-bars";
import { reducedMotion } from "@/lib/gsap";
import { columns, letterAt } from "@/lib/letterforms";
import { days, letters, plans } from "@/lib/week";

const plan = plans[5];
const loads = plan.map((d) => d.load);

/** The letters swell around the one under the thumb, then fall back to the real loads. */
const swell = (at: number) => loads.map((load, i) => Math.max(load * 0.8, 1 - Math.abs(i - at) * 0.24));

export function Hero() {
  // Opens on the visitor's own weekday, which is only known in the browser.
  const [today, setToday] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setToday((new Date().getDay() + 6) % 7));
    return () => cancelAnimationFrame(id);
  }, []);

  // On touch screens a wave runs through the name once, to show the letters can be played.
  const [wave, setWave] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  const stopDemo = () => timers.current.forEach(clearTimeout);

  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(pointer: coarse)").matches) return;
    timers.current = [...letters.map((_, i) => i), null].map((at, i) =>
      window.setTimeout(() => setWave(at), 1700 + i * 130),
    );
    return () => timers.current.forEach(clearTimeout);
  }, []);

  function play(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse") return;
    stopDemo();
    const box = e.currentTarget.getBoundingClientRect();
    const at = letterAt((e.clientX - box.left) / box.width);
    if (at === wave) return;
    if (wave !== null) navigator.vibrate?.(8);
    setWave(at);
    setPicked(at);
  }
  const release = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") setWave(null);
  };

  const active = wave ?? picked ?? today;
  const shown = active ?? 0;

  return (
    <section id="top" className="relative flex h-svh min-h-[38rem] flex-col overflow-hidden bg-black">
      <div className="settle absolute inset-0">
        <div data-drift="5" className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="A lifter gripping a loaded barbell in a dark gym"
            fill
            preload
            sizes="(max-width: 767px) 90vh, 120vw"
            className="translate-y-[14%] scale-[1.35] object-cover brightness-[0.55] md:brightness-100 md:translate-x-[-4%] md:translate-y-[4%] md:scale-[1.22]"
          />
        </div>
      </div>

      <div className="relative px-edge pt-24 lg:pt-28">
        <h1 className="enter display max-w-[5em] text-[min(21vw,9svh)] leading-[0.86] md:text-head">
          Strength coaching
        </h1>
        <div className="lg:absolute lg:top-28 lg:right-edge lg:w-[23vw]">
          <p className="enter mt-5 max-w-[30ch] [animation-delay:90ms] lg:mt-0">
            One to one personal training with Kishore. Your week is planned around the days you have.
          </p>
          <div className="enter mt-6 flex items-center gap-5 [animation-delay:180ms]">
            <a href="#start" className="action shrink-0">
              Start training
            </a>
            <p className="text-small leading-tight lg:hidden">
              <span className="block font-bold">{days[shown]}</span>
              {plan[shown].name}
            </p>
          </div>
          <p className="enter mt-6 hidden max-w-[34ch] text-small [animation-delay:260ms] lg:block">
            <span className="font-bold">
              {days[shown]}, {plan[shown].name.toLowerCase()}.
            </span>{" "}
            {plan[shown].detail}.
          </p>
        </div>
      </div>

      <div
        className="relative mx-edge mt-6 mb-4 flex min-h-0 flex-1 touch-pan-y flex-col justify-end select-none lg:mt-10"
        onPointerDown={play}
        onPointerMove={play}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <NameBars
          loads={wave === null ? loads : swell(wave)}
          active={active}
          rise
          className="max-h-[46svh] min-h-0 w-full flex-1 lg:max-h-none"
        />
        <div className="relative mt-2 h-11 shrink-0" onMouseLeave={() => setPicked(null)}>
          {letters.map((letter, i) => (
            <button
              key={letter}
              type="button"
              aria-pressed={active === i}
              aria-label={`${days[i]}: ${plan[i].name}`}
              onMouseEnter={() => setPicked(i)}
              onFocus={() => setPicked(i)}
              onClick={() => setPicked(i)}
              className={`absolute bottom-0 text-center text-small leading-tight font-medium transition-colors ${
                active === i ? "text-red" : ""
              }`}
              style={{ left: `${columns[i].left * 100}%`, width: `${columns[i].width * 100}%` }}
            >
              {/* The lower part of the letter above belongs to the target too. */}
              <span className="absolute inset-x-0 bottom-0 h-[26svh]" />
              <span className="flex h-11 flex-col items-center justify-center whitespace-nowrap">
                <span>{days[i].slice(0, 3)}</span>
                <span className="hidden lg:block">{plan[i].name}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
