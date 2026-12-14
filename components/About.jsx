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
    <section id="about" className="border-y border-white/10 py-24 md:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Approach</p>
            <h2 className="font-display section-title max-w-md">Built for evidence—and the real world.</h2>
          </div>

          <div>
            <p className="max-w-3xl text-xl leading-9 text-slate-300 md:text-2xl md:leading-10">
              I work at the intersection of applied AI, statistical research, and business decision-making. My work spans peer-reviewed research, forecasting at ISRO, enterprise AI tooling, and quantitative finance systems.
            </p>

            <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {principles.map(({ icon: Icon, title, text }) => (
                <li key={title} className="grid gap-2 py-6 sm:grid-cols-[2.5rem_14rem_1fr] sm:items-baseline sm:gap-6">
                  <Icon className="text-[#8EA0FF]" size={22} aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">{title}</h3>
                  <p className="text-base leading-7 text-slate-400">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
