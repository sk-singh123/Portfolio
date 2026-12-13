import { BookOpen, CheckCircle2, FlaskConical } from "lucide-react";
import { research } from "../data/mock";

export default function Research() {
  return (
    <section id="research" className="py-24 md:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="eyebrow">04 · Research</p>
          <h2 className="section-title max-w-md">Questions first. Methods made explicit.</h2>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
            Research interests include trustworthy AI, multimodal learning, spatiotemporal forecasting, statistical validation, and applied language systems.
          </p>
        </div>

        <article className="glass-card overflow-hidden rounded-3xl">
          <div className="border-b border-white/10 p-7 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#57e6b1]/10 px-3 py-1.5 font-mono text-xs text-[#57e6b1]">
                <CheckCircle2 size={14} aria-hidden="true" /> {research.status}
              </span>
              <BookOpen className="text-slate-600" size={28} aria-hidden="true" />
            </div>
            <p className="mt-9 font-mono text-xs uppercase tracking-[0.17em] text-slate-500">Research publication</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">{research.title}</h3>
            <p className="mt-3 text-lg font-medium leading-7 text-[#73b7ff]">{research.subtitle}</p>
            <p className="mt-7 max-w-3xl text-base leading-7 text-slate-300">{research.abstract}</p>
          </div>

          <div className="p-7 md:p-10">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <FlaskConical size={17} className="text-[#57e6b1]" aria-hidden="true" /> Method families
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {research.methods.map((method) => (
                <li key={method} className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-slate-300">{method}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
