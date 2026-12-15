import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <section className="bg-chalk px-edge py-section text-black">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <h2 data-reveal className="display col-span-12 text-head md:col-span-5">
          Before you ask
        </h2>
        <div className="col-span-12 grid gap-2 md:col-span-7">
          {faqs.map((f) => (
            <details key={f.q} className="group -mx-5 px-5 transition-colors open:bg-white md:mx-0 md:px-6">
              <summary className="flex items-start justify-between gap-6 py-4 md:py-5">
                <h3 className="text-lead font-semibold">{f.q}</h3>
                <svg
                  viewBox="0 0 24 24"
                  className="mt-1 size-6 shrink-0 transition-transform duration-300 group-open:rotate-180 group-hover:text-red"
                  aria-hidden="true"
                >
                  <path d="m4 8 8 8 8-8" fill="none" stroke="currentColor" strokeWidth="3.5" />
                </svg>
              </summary>
              <p className="max-w-[56ch] pb-7">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
