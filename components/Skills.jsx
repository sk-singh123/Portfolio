import { skillGroups } from "../data/mock";

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">05 · Toolkit</p>
            <h2 className="section-title">From raw data to a working system.</h2>
          </div>
          <p className="max-w-md text-base leading-7 text-slate-400">
            A practical stack for exploration, experimentation, evaluation, communication, and deployment.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <article key={group.title} className="bg-[#0a0f19] p-7 transition hover:bg-[#101827] md:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#57e6b1]">{group.eyebrow}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{group.title}</h3>
                </div>
                <span className="font-mono text-sm text-slate-600">0{index + 1}</span>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2.5" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-sm text-slate-300">
                    {item}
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
