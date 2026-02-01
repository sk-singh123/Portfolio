"use client";

import React from "react";
import {
  Code,
  Database,
  Brain,
  Cloud,
  FileText,
  BarChart,
} from "lucide-react";
import {
  skills,
  certifications,
  achievements,
  leadership,
} from "../data/mock";

const SkillCard = ({ icon: Icon, title, items }) => (
  <div className="bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-6 hover:border-[#00d4ff] hover:shadow-lg hover:shadow-[#00d4ff]/10 transition-all duration-300">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 bg-gradient-to-br from-[#00d4ff]/20 to-[#667eea]/20 rounded-lg flex items-center justify-center text-[#00d4ff]">
        <Icon size={26} />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <ul className="space-y-2 text-slate-300 text-sm">
      {items.map((item, index) => (
        <li key={index} className="leading-relaxed">
          • {item}
        </li>
      ))}
    </ul>
  </div>
);

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 bg-[#0a0e27] border-t border-[#00d4ff]/10 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00d4ff] text-sm font-semibold tracking-wider uppercase mb-2">
            Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            What I Do
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00d4ff] to-[#667eea] mx-auto mt-4"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard icon={Code} title="Programming & Tools" items={skills} />
          <SkillCard icon={Brain} title="AI & Machine Learning" items={certifications} />
          <SkillCard icon={Database} title="Data & Analytics" items={achievements} />
          <SkillCard icon={Cloud} title="Cloud & DevOps" items={leadership} />
          <SkillCard icon={FileText} title="Documentation & Reports" items={["Technical Writing", "Research Papers", "Project Reports"]} />
          <SkillCard icon={BarChart} title="Business & Finance" items={["Quantitative Analysis", "Data-Driven Decisions", "Market Research"]} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
