"use client";

import { useEffect, useState } from "react";
import { NameBars } from "@/components/name-bars";
import { nav } from "@/lib/site";
import { plans } from "@/lib/week";

const menuLoads = plans[5].map((d) => d.load);

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 200);
      setSolid(y > 200);
      last = y;
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[transform,background-color] duration-300 focus-within:translate-y-0 ${
        hidden && !open ? "-translate-y-full" : ""
      } ${solid || open ? "bg-black" : ""}`}
    >
      <div className="flex h-18 items-center justify-between px-edge">
        <a href="#top" className="display text-lead" onClick={() => setOpen(false)}>
          Kishore
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-small font-medium md:flex">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="py-3 transition-colors hover:text-red">
              {l.label}
            </a>
          ))}
          <a href="#start" className="action min-h-11 px-5">
            Start training
          </a>
        </nav>
        {solid && !open && (
          <a href="#start" className="enter action mr-2 ml-auto min-h-11 px-4 text-small md:hidden">
            Start training
          </a>
        )}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 min-h-11 px-3 font-semibold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className={`h-[calc(100dvh-4.5rem)] flex-col bg-black px-edge pt-4 pb-5 md:hidden ${open ? "flex" : "hidden"}`}
      >
        <ul className="grid gap-4">
          {[...nav, { href: "#start", label: "Start training" }].map((l, i) => (
            <li key={l.href} className="enter" style={{ animationDelay: `${i * 50}ms` }}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="display block text-head active:text-red"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <NameBars loads={menuLoads} rise className="mt-8 min-h-0 w-full flex-1 text-red" />
      </nav>
    </header>
  );
}
