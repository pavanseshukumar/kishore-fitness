import Image from "next/image";

const stages = [
  {
    when: "Week 1",
    rows: [
      ["Talk through goals, injuries and your diary", "30 min"],
      ["Movement check: squat, hinge, press, pull", "60 min"],
    ],
  },
  {
    when: "Weeks 2 to 4",
    rows: [
      ["Learn the lifts with light weights", "3 weeks"],
      ["Set protein and step targets", "20 min"],
    ],
  },
  {
    when: "Weeks 5 to 11",
    rows: [
      ["Add weight in small steps", "6 weeks"],
      ["One lighter week to recover", "1 week"],
      ["Review the numbers together", "Monthly"],
    ],
  },
  {
    when: "Week 12",
    rows: [["Retest every lift from week one", "60 min"]],
  },
];

export function Plan() {
  return (
    <section id="plan">
      <div className="relative h-[70svh] overflow-hidden">
        <Image
          data-drift="6"
          src="/images/track.jpg"
          alt="A sprinter set in the blocks on a red running track"
          fill
          sizes="100vw"
          className="object-cover object-[40%_60%]"
        />
      </div>
      <div className="grid grid-cols-12 items-start gap-x-6 gap-y-12 bg-red px-edge py-section text-black">
        <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-6">
          <h2 data-reveal className="display text-head">
            Your first twelve weeks
          </h2>
          <p data-reveal className="mt-8 max-w-[36ch] text-lead font-medium">
            Long enough to change what you can lift. Short enough to see the end from the start.
          </p>
          <a
            data-reveal
            href="#start"
            className="action mt-10 bg-black text-white hover:bg-white hover:text-black"
          >
            Book week one
          </a>
        </div>
        <div data-reveal className="torn col-span-12 bg-white px-5 pt-8 md:px-9 lg:col-span-5 lg:col-start-8">
          {stages.map((s) => (
            <div key={s.when} className="mb-8">
              <h3 className="text-lead font-bold">{s.when}</h3>
              <ul className="mt-2 grid gap-2">
                {s.rows.map(([what, time]) => (
                  <li key={what} className="flex items-baseline justify-between gap-6">
                    <span>{what}</span>
                    <span className="font-semibold whitespace-nowrap tabular-nums">{time}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="-mx-5 flex justify-between gap-6 bg-black px-5 py-4 font-semibold text-white md:-mx-9 md:px-9">
            <span>You leave with your own programme</span>
            <span className="whitespace-nowrap">12 weeks</span>
          </p>
        </div>
      </div>
    </section>
  );
}
