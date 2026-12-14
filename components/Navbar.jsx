"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { personalInfo } from "../data/mock";

const links = [
  ["home", "Home"],
  ["about", "About"],
  ["projects", "Work"],
  ["videos", "Videos"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // highlight the section in view
  useEffect(() => {
    const ids = ["home", "about", "projects", "videos", "research", "experience", "skills", "education", "achievements", "contact"];
    const map = { research: "videos", skills: "experience", education: "experience", achievements: "experience" };
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(map[e.target.id] || e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4">
      <nav className="section-shell flex items-center justify-between gap-3" aria-label="Primary navigation">
        <button
          type="button"
          onClick={() => goTo("home")}
          className="pill flex items-center gap-3 py-2 pl-2 pr-5 text-left"
          aria-label="Go to the top of the page"
        >
          <span className="font-display grid h-8 w-8 place-items-center rounded-full bg-[#8EA0FF] text-sm font-bold text-[#0E1430]">
            S
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-white">{personalInfo.name}</span>
        </button>

        <div className="pill hidden items-center gap-1 p-1.5 lg:flex">
          {links.map(([id, label], i) => {
            const on = active === id;
            return (
              <button
                type="button"
                key={id}
                onClick={() => goTo(id)}
                aria-current={on ? "true" : undefined}
                className={`font-display rounded-full px-4 py-2 text-[0.8rem] font-medium tracking-wide transition ${
                  on ? "bg-[#E9ECFA] text-[#0E1430]" : "text-slate-300 hover:text-white"
                }`}
              >
                <span className={`mr-1.5 font-mono text-[0.7rem] ${on ? "text-[#0E1430]/50" : "text-slate-500"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={personalInfo.resume}
            download="Shubham_Kumar_Singh_Resume.pdf"
            className="pill hidden items-center gap-2 px-4 py-3 text-sm font-semibold text-white transition hover:text-[#F4B860] sm:inline-flex"
          >
            <FileDown size={16} aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="pill grid h-12 w-12 place-items-center text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="section-shell mt-2 lg:hidden">
          <div className="pill flex flex-col gap-1 rounded-3xl p-2">
            {links.map(([id, label], i) => (
              <button
                type="button"
                key={id}
                onClick={() => goTo(id)}
                className="font-display rounded-2xl px-4 py-3 text-left text-base font-medium text-slate-200 hover:bg-white/5"
              >
                <span className="mr-2 font-mono text-xs text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </button>
            ))}
            <a
              href={personalInfo.resume}
              download="Shubham_Kumar_Singh_Resume.pdf"
              className="font-display rounded-2xl px-4 py-3 text-base font-medium text-[#F4B860] hover:bg-white/5"
            >
              Download resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
