"use client";

import Image from "next/image";
import { useWeek } from "@/components/week-context";
import { formats, site } from "@/lib/site";
import { dayOptions } from "@/lib/week";

const goals = ["Get stronger", "Lose fat", "Build muscle", "Get fitter", "Come back after a break"];

export function Start() {
  const { count, setCount } = useWeek();

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Hi Kishore, I'm ${data.get("name")}.`,
      `I want to ${String(data.get("goal")).toLowerCase()}.`,
      `I can train ${count} days a week, ${String(data.get("format")).toLowerCase()}.`,
      String(data.get("note") ?? "").trim(),
    ]
      .filter(Boolean)
      .join("\n");
    const body = encodeURIComponent(text);
    window.location.href = site.whatsapp
      ? `https://wa.me/${site.whatsapp}?text=${body}`
      : `mailto:${site.email}?subject=${encodeURIComponent("Training with Kishore")}&body=${body}`;
  }

  return (
    <section id="start" className="relative overflow-hidden bg-black">
      <Image
        data-drift="4"
        src="/images/rack.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover brightness-[0.45]"
      />
      <div className="relative grid grid-cols-12 gap-x-6 gap-y-12 px-edge py-section">
        <div className="col-span-12 md:col-span-6">
          <h2 data-reveal className="display text-head">
            Start on Monday
          </h2>
          <p data-reveal className="mt-8 max-w-[30ch] text-lead font-medium">
            Say what you want and how many days you have. The first call is free and takes thirty minutes.
          </p>
        </div>
        <form
          onSubmit={send}
          data-reveal
          className="col-span-12 grid gap-5 bg-coal p-5 md:col-span-6 md:p-9 lg:col-span-5 lg:col-start-8"
        >
          <label className="grid gap-2 font-semibold">
            Your name
            <input name="name" required autoComplete="name" className="field font-normal" />
          </label>
          <label className="grid gap-2 font-semibold">
            What you want
            <select name="goal" className="field font-normal">
              {goals.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="mb-2 font-semibold">Days a week</legend>
            <div className="grid grid-cols-5 gap-1.5">
              {dayOptions.map((n) => (
                <label
                  key={n}
                  className="display relative flex min-h-14 cursor-pointer items-center justify-center bg-black text-lead transition-colors hover:text-red has-checked:bg-white has-checked:text-black has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
                >
                  <input
                    type="radio"
                    name="days"
                    value={n}
                    checked={count === n}
                    onChange={() => setCount(n)}
                    className="sr-only"
                  />
                  {n}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="grid gap-2 font-semibold">
            How you want to train
            <select name="format" className="field font-normal">
              {formats.map((f) => (
                <option key={f.name}>{f.name}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 font-semibold">
            Injuries or anything else
            <textarea name="note" rows={3} placeholder="Optional" className="field resize-y font-normal" />
          </label>
          <button type="submit" className="action mt-2 w-full">
            {site.whatsapp ? "Send on WhatsApp" : "Send by email"}
          </button>
        </form>
      </div>
    </section>
  );
}
