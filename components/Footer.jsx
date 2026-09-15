import { personalInfo } from "../data/mock";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-shell flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <p className="font-mono text-xs uppercase tracking-[0.14em]">Designed for clarity · Built with Next.js</p>
      </div>
    </footer>
  );
}
