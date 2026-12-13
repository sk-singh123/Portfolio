import { ArrowUpRight, FileDown, Github, Linkedin, Mail, Youtube } from "lucide-react";
import { personalInfo } from "../data/mock";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="section-shell">
        <div className="glass-card relative overflow-hidden rounded-[2rem] p-7 md:p-14 lg:p-20">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#57e6b1]/10 blur-3xl" aria-hidden="true" />
          <p className="eyebrow">09 · Contact</p>
          <div className="relative mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-4xl text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.065em] text-white">
                Have a hard problem?
                <span className="accent-text block">Let&apos;s make it tractable.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
                Reach out to discuss machine learning, data science, research, or a role where careful technical work matters.
              </p>
            </div>

            <a
              href={`mailto:${personalInfo.email}?subject=Hello%20Shubham`}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-[#57e6b1] px-6 py-4 text-sm font-bold text-[#04110c] transition hover:-translate-y-0.5 hover:bg-[#7bf0c5]"
            >
              Start a conversation <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="relative mt-14 flex flex-wrap gap-3 border-t border-white/10 pt-7">
            {[
              [`mailto:${personalInfo.email}`, "Email", Mail],
              [personalInfo.linkedin, "LinkedIn", Linkedin],
              [personalInfo.github, "GitHub", Github],
              [personalInfo.youtube, "YouTube", Youtube],
              [personalInfo.resume, "Resume", FileDown],
            ].map(([href, label, Icon]) => (
              <a
                key={label}
                href={href}
                target={["Email", "Resume"].includes(label) ? undefined : "_blank"}
                rel={["Email", "Resume"].includes(label) ? undefined : "noopener noreferrer"}
                download={label === "Resume" ? "Shubham_Kumar_Singh_Resume.pdf" : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                <Icon size={16} aria-hidden="true" /> {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
