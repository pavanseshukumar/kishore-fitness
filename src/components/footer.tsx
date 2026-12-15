import { NameBars } from "@/components/name-bars";
import { nav, site } from "@/lib/site";
import { plans } from "@/lib/week";

const link = "inline-block py-1.5 font-medium transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-red px-edge pt-16 pb-6 text-black md:pt-20">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <p className="col-span-12 max-w-[24ch] text-lead font-semibold md:col-span-6">
          Seven letters, seven days. See you at the bar.
        </p>
        <ul className="col-span-6 md:col-span-3">
          {nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={link}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="col-span-6 md:col-span-3">
          <li>
            <a href="#start" className={link}>
              Start training
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={`${link} break-words`}>
              {site.email}
            </a>
          </li>
          {site.instagram && (
            <li>
              <a href={site.instagram} className={link}>
                Instagram
              </a>
            </li>
          )}
        </ul>
      </div>
      <NameBars
        loads={plans[5].map((d) => d.load * 0.6)}
        growOnScroll
        className="mt-16 h-[34svh] w-full md:mt-20 md:h-[62svh]"
      />
      <p className="mt-5 text-small font-medium">Photography from Unsplash.</p>
    </footer>
  );
}
