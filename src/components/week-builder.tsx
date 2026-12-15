"use client";

import { NameBars } from "@/components/name-bars";
import { useWeek } from "@/components/week-context";
import { columns } from "@/lib/letterforms";
import { dayOptions, days, formatMinutes, plans, weekMinutes } from "@/lib/week";

export function WeekBuilder() {
  const { count, setCount } = useWeek();
  const plan = plans[count];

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
          <div data-reveal className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div role="group" aria-label="Training days per week" className="flex gap-1.5">
              {dayOptions.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={count === n}
                  aria-label={`${n} days a week`}
                  onClick={() => setCount(n)}
                  className={`display size-14 text-lead transition-[background-color,color,transform] active:scale-95 ${
                    count === n ? "bg-red text-black" : "bg-black text-white hover:bg-coal hover:text-red"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="font-semibold">
              {formatMinutes(weekMinutes(count))} of training
            </p>
          </div>
        </div>
      </div>

      <NameBars loads={plan.map((d) => d.load)} className="mt-10 h-[34svh] w-full lg:h-[48svh]" />

      <ol className="relative mt-5 grid gap-4 lg:block lg:h-32">
        {plan.map((d, i) => (
          <li
            key={days[i]}
            className="grid grid-cols-[4.5rem_1fr] gap-x-4 lg:absolute lg:block lg:w-(--col)"
            style={
              {
                left: `${columns[i].left * 100}%`,
                "--col": `${columns[i].width * 100}%`,
              } as React.CSSProperties
            }
          >
            <span className="font-semibold">{days[i].slice(0, 3)}</span>
            <span>
              <span className="block font-semibold">{d.name}</span>
              {/* The letter I is too narrow to carry a description on desktop. */}
              <span className={`block text-small ${i === 1 ? "lg:hidden" : ""}`}>{d.detail}</span>
            </span>
          </li>
        ))}
      </ol>

      <a href="#start" className="action mt-10 bg-black text-white hover:bg-red hover:text-black">
        Ask for this week
      </a>
    </section>
  );
}
