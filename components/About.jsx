import Image from "next/image";
import { BrainCircuit, ChartNoAxesCombined, CloudCog } from "lucide-react";

const principles = [
  {
    icon: BrainCircuit,
    title: "Model with purpose",
    text: "Start with the decision a model should improve, then choose the right method and metric.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Make evidence legible",
    text: "Turn complex analysis into clear findings that technical and business teams can act on.",
  },
  {
    icon: CloudCog,
    title: "Think beyond notebooks",
    text: "Design repeatable pipelines, track experiments, and treat deployment as part of the solution.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 md:py-44">
      <div className="section-shell">
        <div className="glass-card grid gap-10 rounded-[2rem] p-6 md:p-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[1.5rem] border border-white/10 lg:mx-0 lg:max-w-none">
            <Image src="/shubham1.png" alt="Shubham Kumar Singh" fill sizes="(max-width: 1024px) 20rem, 26rem" className="object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1430] via-[#0E1430]/60 to-transparent p-5 pt-20">
              <p className="font-display text-lg font-semibold text-white">Shubham Kumar Singh</p>
              <p className="text-sm text-slate-300">Data scientist, India</p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="eyebrow">About</p>
            <h2 className="font-display section-title max-w-xl">A mathematician who ships working systems.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Maths at the University of Calcutta, then IIT (ISM) Dhanbad, now data science and management at IIT Ropar and
              IIM Amritsar. I like noisy data and finding out whether a pattern in it is real: ocean forecasting at ISRO,
              portfolio backtests with significance tests, and an AI assistant that answers accounting questions from live
              TallyPrime data.
            </p>

            <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {principles.map(({ icon: Icon, title, text }) => (
                <li key={title} className="grid gap-2 py-5 sm:grid-cols-[2rem_12rem_1fr] sm:items-baseline sm:gap-5">
                  <Icon className="text-[#8EA0FF]" size={20} aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold tracking-tight text-white">{title}</h3>
                  <p className="text-sm leading-6 text-slate-400">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
