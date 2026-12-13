"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github, Lock } from "lucide-react";
import ProjectMedia from "./ProjectMedia";
import { moreProjects, personalInfo, projectFilters, projects } from "../data/mock";

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const visible = filter === "all" ? projects : projects.filter((p) => p.tags.includes(filter));
  const visibleMore = filter === "all" ? moreProjects : moreProjects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="border-y border-white/10 py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">02 · Selected work</p>
            <h2 className="section-title">Projects built around outcomes.</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              Each one starts with a real question, is tested against honest baselines, and ships as something people can use. Several come with a short demo video.
            </p>
          </div>
          <a
            href={`${personalInfo.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-white transition hover:text-[#57e6b1]"
          >
            View all repositories <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectFilters.map(({ id, label }) => {
            const count =
              id === "all"
                ? projects.length + moreProjects.length
                : projects.filter((p) => p.tags.includes(id)).length + moreProjects.filter((p) => p.tags.includes(id)).length;
            const active = filter === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "border-[#57e6b1] bg-[#57e6b1] text-[#04110c]"
                    : "border-white/15 text-slate-300 hover:border-white/30 hover:text-white"
                }`}
              >
                {label}
                <span className={`font-mono text-xs ${active ? "text-[#04110c]/70" : "text-slate-500"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-6">
          {visible.map((project, index) => (
            <article key={project.slug} id={`project-${project.slug}`} className="glass-card overflow-hidden rounded-3xl">
              <div className="grid lg:grid-cols-2">
                <div className={`min-h-72 lg:min-h-full ${index % 2 ? "lg:order-2" : ""}`}>
                  <ProjectMedia project={project} />
                </div>

                <div className="flex flex-col justify-between p-7 md:p-10">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                      Case study · {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white md:text-3xl">{project.title}</h3>
                    <p className="mt-2 text-base font-medium text-[#73b7ff]">{project.kicker}</p>
                    <p className="mt-5 text-base leading-7 text-slate-300">{project.description}</p>

                    <dl className="mt-7 grid grid-cols-3 gap-3 border-y border-white/10 py-5">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <dd className="text-xl font-semibold tracking-tight text-white md:text-2xl">{m.value}</dd>
                          <dt className="mt-1 text-xs leading-4 text-slate-500">{m.label}</dt>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-5 text-sm leading-6 text-slate-400">{project.detail}</p>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
                      {project.techStack.map((tech) => (
                        <li key={tech} className="rounded-md bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-400">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#57e6b1]/60 hover:bg-[#57e6b1]/10"
                      >
                        <Github size={16} aria-hidden="true" /> View code
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm text-slate-500">
                        <Lock size={15} aria-hidden="true" /> Private client code · demo on request
                      </span>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#57e6b1] px-5 py-2.5 text-sm font-bold text-[#04110c] transition hover:bg-[#7bf0c5]"
                      >
                        Live demo <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {visibleMore.length > 0 && (
          <div className="mt-16">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">More projects</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleMore.map((p) => (
                <a
                  key={p.title}
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#57e6b1]/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-lg font-semibold leading-snug text-white">{p.title}</h4>
                    <ArrowUpRight className="shrink-0 text-slate-500 transition group-hover:text-[#57e6b1]" size={18} aria-hidden="true" />
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded bg-white/5 px-2 py-1 font-mono text-[0.7rem] text-slate-400">
                        {s}
                      </li>
                    ))}
                  </ul>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
