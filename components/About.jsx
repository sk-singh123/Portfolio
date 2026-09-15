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
            <p className="eyebrow">01 · Approach</p>
            <h2 className="section-title max-w-md">Research depth. Product discipline.</h2>
          </div>

          <div>
            <p className="max-w-3xl text-xl leading-9 text-slate-300 md:text-2xl md:leading-10">
              I work at the intersection of machine learning, statistical research, and business thinking. My focus is not just training models—it is understanding the system around them and building work that holds up outside a notebook.
            </p>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {principles.map(({ icon: Icon, title, text }) => (
                <article key={title} className="glass-card rounded-2xl p-6">
                  <Icon className="text-[#57e6b1]" size={24} aria-hidden="true" />
                  <h3 className="mt-8 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
