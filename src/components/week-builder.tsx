"use client";

import { useEffect, useRef, useState } from "react";
import { NameBars } from "@/components/name-bars";
import { useWeek } from "@/components/week-context";
import { columns } from "@/lib/letterforms";
import { dayOptions, days, formatMinutes, plans, weekMinutes } from "@/lib/week";

function Picker({ className }: { className: string }) {
  const { count, setCount } = useWeek();
  return (
    <div className={`items-center gap-3 lg:gap-5 ${className}`}>
      <div role="group" aria-label="Training days per week" className="flex gap-1.5">
        {dayOptions.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={count === n}
            aria-label={`${n} days a week`}
            onClick={() => {
              navigator.vibrate?.(12);
              setCount(n);
            }}
            className={`display size-11 text-lead transition-[background-color,color,transform] active:scale-90 lg:size-14 ${
              count === n ? "bg-red text-black" : "bg-black text-white hover:bg-coal hover:text-red"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-small leading-tight font-semibold lg:text-body">
        {formatMinutes(weekMinutes(count))} <span className="max-lg:block">a week</span>
      </p>
    </div>
  );
}

export function WeekBuilder() {
  const { count } = useWeek();
  const plan = plans[count];
  const list = useRef<HTMLOListElement>(null);
  const [day, setDay] = useState<number | null>(null);

  // Below the desktop layout the letters stay pinned and follow the day being read.
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 1023px)");
    const seen = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = Number((e.target as HTMLElement).dataset.day);
          if (e.isIntersecting) seen.add(i);
          else seen.delete(i);
        }
        setDay(narrow.matches && seen.size ? Math.min(...seen) : null);
      },
      { rootMargin: "-62% 0px -30% 0px" },
    );
    list.current!.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section id="week" className="bg-chalk px-edge py-section text-black">
      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8">
        <h2 data-reveal className="display col-span-12 text-head lg:col-span-7">
          How many days do you have?
        </h2>
        <div className="col-span-12 lg:col-span-5">
          <p data-reveal className="max-w-[48ch]">
            Seven letters in Kishore, seven days in a week. Pick how many you can train and each letter
            becomes a day. The taller it stands, the harder you work.
          </p>
          <Picker className="mt-6 hidden lg:flex" />
        </div>
      </div>

      <div className="mt-6 lg:mt-10">
        <div className="sticky top-0 z-10 bg-chalk pt-4 pb-4 lg:static lg:p-0">
          <NameBars loads={plan.map((d) => d.load)} active={day} className="h-[27svh] w-full lg:h-[48svh]" />
          <Picker className="mt-4 flex lg:hidden" />
        </div>

        <ol ref={list} className="relative lg:mt-5 lg:h-32">
          {plan.map((d, i) => (
            <li
              key={days[i]}
              data-day={i}
              className={`flex h-[25svh] min-h-40 flex-col justify-center transition-opacity duration-300 lg:absolute lg:block lg:h-auto lg:min-h-0 lg:w-(--col) lg:opacity-100 ${
                day === null || day === i ? "" : "opacity-30"
              }`}
              style={
                {
                  left: `${columns[i].left * 100}%`,
                  "--col": `${columns[i].width * 100}%`,
                } as React.CSSProperties
              }
            >
              <span className="font-semibold">
                {days[i].slice(0, 3)}
                <span className="lg:hidden">{days[i].slice(3)}</span>
              </span>
              <span className="my-1 block font-semibold max-lg:display max-lg:text-[19vw] max-lg:leading-[0.86] lg:my-0">
                {d.name}
              </span>
              {/* The letter I is too narrow to carry a description on desktop. */}
              <span className={`block lg:text-small ${i === 1 ? "lg:hidden" : ""}`}>{d.detail}</span>
            </li>
          ))}
        </ol>
      </div>

      <a
        href="#start"
        className="action mt-10 bg-black text-white hover:bg-red hover:text-black max-md:w-full"
      >
        Ask for this week
      </a>
    </section>
  );
}
