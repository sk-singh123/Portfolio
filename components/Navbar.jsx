"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { personalInfo } from "../data/mock";

const links = [
  ["about", "About"],
  ["projects", "Work"],
  ["videos", "Videos"],
  ["research", "Research"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled ? "border-b border-white/10 bg-[#0E1430]/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="section-shell flex h-20 items-center justify-between" aria-label="Primary navigation">
        <button
          type="button"
          onClick={() => goTo("home")}
          className="group flex items-center gap-3 text-left"
          aria-label="Go to the top of the page"
        >
          <span className="font-display grid h-10 w-10 place-items-center rounded-xl bg-[#8EA0FF] text-base font-bold text-[#0E1430] transition group-hover:rotate-[-6deg]">
            S
          </span>
          <span className="font-display hidden text-base font-semibold tracking-tight text-white sm:block">{personalInfo.name}</span>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([id, label]) => (
            <button
              type="button"
              key={id}
              onClick={() => goTo(id)}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {label}
            </button>
          ))}
          <a
            href={personalInfo.resume}
            download="Shubham_Kumar_Singh_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#8EA0FF]/60 hover:bg-[#8EA0FF]/10"
          >
            <FileDown size={16} aria-hidden="true" />
            Resume
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      <div
        className="absolute bottom-0 left-0 h-px origin-left bg-gradient-to-r from-[#8EA0FF] to-[#F4B860]"
        style={{ width: "100%", transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-[#0E1430]/95 px-4 py-5 backdrop-blur-xl md:hidden">
          <div className="section-shell flex flex-col gap-2">
            {links.map(([id, label]) => (
              <button
                type="button"
                key={id}
                onClick={() => goTo(id)}
                className="rounded-xl px-4 py-3 text-left text-base font-medium text-slate-200 hover:bg-white/5"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
