"use client";

import Image from "next/image";
import { ArrowDown, FileDown, Github, Linkedin, Mail, Youtube } from "lucide-react";
import SignalChart from "./SignalChart";
import { personalInfo } from "../data/mock";

const socials = [
  [personalInfo.linkedin, "LinkedIn", Linkedin],
  [personalInfo.github, "GitHub", Github],
  [personalInfo.youtube, "YouTube", Youtube],
  [`mailto:${personalInfo.email}`, "Email", Mail],
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
      <div className="section-shell grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="rise text-lg text-slate-300" style={{ "--d": "0ms" }}>
            Data scientist and ML engineer, IIT Ropar and IIM Amritsar
          </p>

          <h1
            className="rise font-display mt-5 max-w-4xl text-[clamp(2.9rem,6.4vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white"
            style={{ "--d": "120ms" }}
          >
            I find out whether the pattern is real.
          </h1>

          <p className="rise mt-6 max-w-2xl text-lg leading-8 text-slate-300" style={{ "--d": "260ms" }}>
            I build forecasting models, recommenders and AI agents, and test each one against an honest baseline before I
            trust it, from ocean forecasts at ISRO to portfolio risk.
          </p>

          <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--d": "380ms" }}>
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#8EA0FF] px-6 py-3.5 text-sm font-semibold text-[#0E1430] transition hover:bg-[#A8B6FF]"
            >
              See my projects <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a
              href={personalInfo.resume}
              download="Shubham_Kumar_Singh_Resume.pdf"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#F4B860]/70 hover:text-[#F4B860]"
            >
              Download resume <FileDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="rise mx-auto w-full max-w-[13rem] sm:max-w-[16.5rem] lg:mr-0" style={{ "--d": "200ms" }} aria-label="Photo and profiles">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#151C3F]">
            <Image
              src="/shubham1.png"
              alt="Shubham Kumar Singh"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 20rem"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0E1430] to-transparent" />
          </div>
          <ul className="mt-3 grid grid-cols-4 gap-2">
            {socials.map(([href, label, Icon]) => (
              <li key={label}>
                <a
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  title={label}
                  className="grid h-11 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-[#8EA0FF]/60 hover:bg-[#8EA0FF]/10 hover:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <figure className="mt-10 flex flex-1 flex-col">
        <div className="relative min-h-[200px] flex-1 border-y border-white/10 bg-[#0B1029]/60">
          <div className="absolute inset-0">
          <SignalChart />
          </div>
        </div>
        <figcaption className="section-shell flex flex-col gap-3 py-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <span>
            Live: noisy data, the pattern underneath, and how sure we can be about it. Hover to inspect a point.
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-1 text-slate-400" aria-hidden="true">
            <span className="inline-flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-[#CDD4F5]/70" />Observed</span>
            <span className="inline-flex items-center gap-2"><i className="h-0.5 w-4 rounded bg-[#8EA0FF]" />Fitted signal</span>
            <span className="inline-flex items-center gap-2"><i className="h-2.5 w-4 rounded-sm border border-dashed border-[#F4B860]/60 bg-[#F4B860]/10" />95% band</span>
            <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-[#F4B860]" />Project result</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
