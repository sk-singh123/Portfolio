import { Github, Linkedin, Mail, Youtube } from "lucide-react";
import { personalInfo } from "../data/mock";

const socials = [
  [personalInfo.linkedin, "LinkedIn", Linkedin],
  [personalInfo.github, "GitHub", Github],
  [personalInfo.youtube, "YouTube", Youtube],
  [`mailto:${personalInfo.email}`, "Email", Mail],
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-shell flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <ul className="flex gap-2">
          {socials.map(([href, label, Icon]) => (
            <li key={label}>
              <a
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:border-[#57e6b1]/50 hover:text-white"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs uppercase tracking-[0.14em]">Built with Next.js · Hosted on Vercel</p>
      </div>
    </footer>
  );
}
