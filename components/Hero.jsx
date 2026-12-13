"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, FileDown, Github, Linkedin, Mail, Youtube } from "lucide-react";
import { personalInfo, stats } from "../data/mock";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.18fr_0.82fr]">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#57e6b1] shadow-[0_0_18px_#57e6b1]" />
            <span className="eyebrow">Applied AI · Quantitative research · ML systems</span>
          </div>

          <h1 className="max-w-4xl text-[clamp(3.4rem,9vw,7.8rem)] font-semibold leading-[0.84] tracking-[-0.075em] text-white">
            Research rigor.
            <span className="accent-text block">Systems that ship.</span>
          </h1>

          <div className="mt-9 grid gap-8 border-l border-white/15 pl-6 md:grid-cols-[1fr_auto] md:items-end md:pl-8">
            <div>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">{personalInfo.summary}</p>
              <p className="mt-4 font-mono text-sm text-slate-500">{personalInfo.name} · {personalInfo.role}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex w-fit items-center gap-3 rounded-full bg-[#57e6b1] px-6 py-3.5 text-sm font-bold text-[#04110c] transition hover:-translate-y-0.5 hover:bg-[#7bf0c5]"
              >
                Explore my work <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a
                href={personalInfo.resume}
                download="Shubham_Kumar_Singh_Resume.pdf"
                className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#57e6b1]/60 hover:bg-[#57e6b1]/10"
              >
                Download resume <FileDown size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{stat.value}</dd>
                <dt className="mt-1 text-xs text-slate-500 md:text-sm">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <aside className="relative mx-auto w-full max-w-md lg:justify-self-end" aria-label="Profile and contact links">
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-[#101827]">
              <Image
                src="/shubham1.png"
                alt="Shubham Kumar Singh"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 36vw"
                className="object-cover object-top grayscale-[15%]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b12] via-[#070b12]/70 to-transparent p-6 pt-28">
                <p className="text-2xl font-semibold text-white">{personalInfo.name}</p>
                <p className="mt-1 text-sm text-slate-300">{personalInfo.role} · {personalInfo.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-2 pt-4 sm:grid-cols-4">
              {[
                [personalInfo.github, "GitHub", Github],
                [personalInfo.linkedin, "LinkedIn", Linkedin],
                [personalInfo.youtube, "YouTube", Youtube],
                [`mailto:${personalInfo.email}`, "Email", Mail],
              ].map(([href, label, Icon]) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 px-2 py-3 text-xs font-semibold text-slate-300 transition hover:border-[#57e6b1]/50 hover:text-white"
                >
                  <Icon size={15} aria-hidden="true" /> {label}
                </a>
              ))}
            </div>
          </div>

          <div className="absolute -right-5 -top-5 hidden h-24 w-24 items-center justify-center rounded-full border border-[#57e6b1]/30 bg-[#0b121d] font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[#57e6b1] md:flex">
            <ArrowUpRight className="absolute" size={22} aria-hidden="true" />
          </div>
        </aside>
      </div>
    </section>
  );
}
