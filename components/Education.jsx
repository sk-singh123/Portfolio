import { ArrowUpRight, Award } from "lucide-react";
import { education } from "../data/mock";

export default function Education() {
  return (
    <section id="education" className="border-y border-white/10 py-24 md:py-32">
      <div className="section-shell">
        <p className="eyebrow">06 · Education</p>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="section-title max-w-2xl">Technical depth meets business context.</h2>
          <ArrowUpRight className="hidden text-[#57e6b1] md:block" size={46} aria-hidden="true" />
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {education.map((item, index) => (
            <article key={item.institution} className="glass-card flex min-h-72 flex-col rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#57e6b1]">{item.startYear}—{item.endYear}</span>
                <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
              </div>
              <div className="mt-auto pt-12">
                <h3 className="text-2xl font-semibold tracking-tight text-white">{item.degree}</h3>
                <p className="mt-2 font-medium text-[#73b7ff]">{item.institution}</p>
                <p className="mt-5 text-sm leading-6 text-slate-400">{item.description}</p>
                <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-300"><Award size={13} className="text-[#57e6b1]" aria-hidden="true" />{item.score}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
