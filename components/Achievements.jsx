import { Award, BadgeCheck } from "lucide-react";
import { achievements, certifications } from "../data/mock";

export default function Achievements() {
  return (
    <section id="achievements" className="border-y border-white/10 py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">07 · Beyond the lab</p>
            <h2 className="section-title">Leadership, competition, and continued learning.</h2>
          </div>
          <Award className="hidden text-[#57e6b1] md:block" size={44} aria-hidden="true" />
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {achievements.map((item) => (
            <article key={item.title} className="glass-card rounded-2xl p-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#57e6b1]">{item.label}</p>
              <h3 className="mt-5 text-xl font-semibold leading-7 text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-400">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-7">
          <p className="text-sm font-semibold text-white">Selected certifications</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {certifications.map((certificate) => (
              <li key={certificate} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">
                <BadgeCheck size={15} className="text-[#57e6b1]" aria-hidden="true" /> {certificate}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
