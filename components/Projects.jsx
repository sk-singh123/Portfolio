import Image from "next/image";
import { ArrowUpRight, Check, Github } from "lucide-react";
import { projects } from "../data/mock";

export default function Projects() {
  return (
    <section id="projects" className="border-y border-white/10 py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">02 · Selected work</p>
            <h2 className="section-title">Projects built around outcomes.</h2>
          </div>
          <a
            href="https://github.com/sk-singh123?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-white transition hover:text-[#57e6b1]"
          >
            View all repositories <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-14 space-y-6">
          {projects.map((project, index) => (
            <article key={project.title} className="glass-card group overflow-hidden rounded-3xl">
              <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
                <div className={`relative min-h-72 overflow-hidden bg-[#0d1420] ${index % 2 ? "lg:order-2" : ""}`}>
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover object-center transition duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b12]/70 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#070b12]/80 px-3 py-1.5 font-mono text-xs text-[#57e6b1] backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-7 md:p-10 lg:p-12">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">Case study · 0{index + 1}</p>
                    <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">{project.title}</h3>
                    <p className="mt-2 text-base font-medium text-[#73b7ff]">{project.kicker}</p>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">{project.description}</p>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">{project.detail}</p>

                    <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-sm leading-5 text-slate-400">
                          <Check className="mt-0.5 shrink-0 text-[#57e6b1]" size={15} aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
                      {project.techStack.map((tech) => (
                        <li key={tech} className="rounded-md bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-400">{tech}</li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-9 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#57e6b1]/60 hover:bg-[#57e6b1]/10"
                  >
                    <Github size={17} aria-hidden="true" /> View code <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
