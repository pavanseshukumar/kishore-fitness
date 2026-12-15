import Image from "next/image";
import { formats } from "@/lib/site";

export function Formats() {
  return (
    <section id="formats" className="bg-black px-edge py-section">
      <h2 data-reveal className="display text-head">
        Three ways to train
      </h2>
      <div className="mt-12 grid grid-cols-12 items-start gap-x-6 gap-y-10 md:mt-20">
        <div className="relative col-span-12 aspect-4/5 overflow-hidden md:sticky md:top-24 md:col-span-5">
          <Image
            data-drift="4"
            src="/images/coaching.jpg"
            alt="A coach guiding a client through a band exercise"
            fill
            sizes="(max-width: 767px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <div className="col-span-12 grid gap-1.5 md:col-span-7">
          {formats.map((f, i) => (
            <details
              key={f.name}
              name="formats"
              open={i === 0}
              data-reveal
              className="group bg-coal transition-colors open:bg-white open:text-black"
            >
              <summary className="flex items-center justify-between gap-6 px-5 py-6 transition-colors group-[:not([open])]:hover:text-red md:px-8 md:py-8">
                <h3 className="display text-head">{f.name}</h3>
                <svg viewBox="0 0 24 24" className="size-7 shrink-0 md:size-9" aria-hidden="true">
                  <path d="M3 12h18" stroke="currentColor" strokeWidth="3.5" />
                  <path
                    d="M12 3v18"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    className="origin-center transition-transform duration-300 group-open:scale-y-0"
                  />
                </svg>
              </summary>
              <div className="px-5 pb-10 md:px-8 md:pb-10">
                <p className="text-lead font-semibold">{f.summary}</p>
                <ul className="mt-5 grid gap-x-8 gap-y-3 lg:grid-cols-2">
                  {f.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
          <p data-reveal className="mt-6 max-w-[52ch]">
            Rates depend on the format and how many days you train. Send the days you picked and Kishore
            replies with a price before you commit to anything.
          </p>
        </div>
      </div>
    </section>
  );
}
