import { ArrowDown, FileDown, Mouse } from "lucide-react";
import { personalInfo } from "../data/mock";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-28 md:pb-14">
      {/* soft haze behind the text so it stays readable over the scene */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(214,220,233,0.95)_0%,rgba(214,220,233,0.7)_45%,transparent_80%)] lg:bg-[linear-gradient(to_right,rgba(214,220,233,0.94)_0%,rgba(214,220,233,0.78)_38%,transparent_62%)]"
        aria-hidden="true"
      />
      <div className="section-shell relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-3xl text-[#0E1430]">
          <p className="rise text-base font-medium text-[#0E1430]/70" style={{ "--d": "0ms" }}>
            Data scientist and ML engineer, IIT Ropar and IIM Amritsar
          </p>
          <h1
            className="rise font-display mt-4 text-[clamp(2.5rem,5.6vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
            style={{ "--d": "120ms" }}
          >
            {personalInfo.name}.
            <span className="block text-[#0E1430]/55">I find out whether the pattern is real.</span>
          </h1>
          <p className="rise mt-6 max-w-xl text-lg leading-8 text-[#0E1430]/80" style={{ "--d": "260ms" }}>
            I build forecasting models, recommenders and AI agents, and test each one against an honest baseline before I
            trust it, from ocean forecasts at ISRO to portfolio risk.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--d": "380ms" }}>
            <a
              href="#projects"
              className="font-display inline-flex items-center gap-2.5 rounded-full bg-[#0E1430] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1d2550]"
            >
              See my work <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a
              href={personalInfo.resume}
              download="Shubham_Kumar_Singh_Resume.pdf"
              className="font-display inline-flex items-center gap-2.5 rounded-full border border-[#0E1430]/25 bg-white/40 px-6 py-3.5 text-sm font-semibold text-[#0E1430] backdrop-blur transition hover:bg-white/70"
            >
              Download resume <FileDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="rise hidden items-center gap-3 text-sm font-medium text-[#0E1430]/70 lg:flex" style={{ "--d": "600ms" }}>
          <Mouse size={18} aria-hidden="true" className="animate-bounce" />
          Scroll to walk through my work
        </p>
      </div>
    </section>
  );
}
