import { CheckCircle2, MapPin } from "lucide-react";
import { experience } from "../data/mock";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="eyebrow">05 · Experience</p>
          <h2 className="section-title max-w-md">Applied research, measured carefully.</h2>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
            Work spanning remote statistical analysis and geospatial forecasting at India&apos;s national space programme.
          </p>
        </div>

        <div className="relative border-l border-white/15 pl-7 md:pl-10">
          {experience.map((item, index) => (
            <article key={item.company} className={`${index ? "border-t border-white/10 pt-10" : ""} pb-10 last:pb-0`}>
              <span className="absolute -left-1.5 mt-2 h-3 w-3 rounded-full border-2 border-[#070b12] bg-[#57e6b1] shadow-[0_0_0_4px_rgba(87,230,177,0.12)]" />
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#57e6b1]">{item.period}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{item.role}</h3>
                  <p className="mt-1 text-base text-[#73b7ff]">{item.company}</p>
                </div>
                <p className="flex items-center gap-2 text-sm text-slate-500"><MapPin size={14} aria-hidden="true" />{item.location}</p>
              </div>
              <p className="mt-6 max-w-3xl text-base leading-7 text-slate-300">{item.description}</p>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-2.5 text-sm leading-6 text-slate-400">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#57e6b1]" size={15} aria-hidden="true" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
