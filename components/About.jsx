"use client";

import React from "react";
import { GraduationCap, Briefcase, Award, Code } from "lucide-react";
import { personalInfo } from "../data/mock";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-[#0a0e27] border-t border-[#00d4ff]/10 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00d4ff] text-sm font-semibold tracking-wider uppercase mb-2">
            About Me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Who I Am
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00d4ff] to-[#667eea] mx-auto mt-4"></div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p>
              I’m <span className="text-[#00d4ff] font-semibold">{personalInfo.name}</span>,
              a Data Science & AI enthusiast currently pursuing my studies at{" "}
              <span className="text-[#00d4ff] font-semibold">IIT Ropar</span> and{" "}
              <span className="text-[#00d4ff] font-semibold">IIM Amritsar</span>.
            </p>

            <p>
              I specialize in **Machine Learning, Deep Learning, and Quantitative
              Analysis**, with hands-on experience building real-world projects,
              models, and data-driven systems.
            </p>

            <p>
              My passion lies in solving complex problems using data, exploring
              finance with AI, and building high-performance systems.
            </p>

            <p>
              I love working on challenging projects, contributing to open-source,
              and collaborating with people who share the same energy.
            </p>
          </div>

          {/* Right: Info Cards */}
          <div className="grid gap-6">
            {/* Education Card */}
            <div className="bg-[#151b3d] border border-[#00d4ff]/20 p-6 rounded-xl flex gap-4 hover:border-[#00d4ff] transition">
              <div className="w-14 h-14 bg-gradient-to-br from-[#00d4ff]/20 to-[#667eea]/20 
              rounded-lg flex items-center justify-center text-[#00d4ff]">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl">Education</h3>
                <p className="text-slate-400 text-sm mt-2">
                  IIT Ropar — Data Science & AI  
                  <br />
                  IIM Amritsar — Management
                </p>
              </div>
            </div>

            {/* Skills Card */}
            <div className="bg-[#151b3d] border border-[#00d4ff]/20 p-6 rounded-xl flex gap-4 hover:border-[#00d4ff] transition">
              <div className="w-14 h-14 bg-gradient-to-br from-[#00d4ff]/20 to-[#667eea]/20 
              rounded-lg flex items-center justify-center text-[#00d4ff]">
                <Code size={28} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl">Core Skills</h3>
                <p className="text-slate-400 text-sm mt-2">
                  Machine Learning, Deep Learning, Python,  
                  Data Analysis, Visualization, Quant Research
                </p>
              </div>
            </div>

            {/* Experience Card */}
            <div className="bg-[#151b3d] border border-[#00d4ff]/20 p-6 rounded-xl flex gap-4 hover:border-[#00d4ff] transition">
              <div className="w-14 h-14 bg-gradient-to-br from-[#00d4ff]/20 to-[#667eea]/20 
              rounded-lg flex items-center justify-center text-[#00d4ff]">
                <Briefcase size={28} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl">Experience</h3>
                <p className="text-slate-400 text-sm mt-2">
                  Worked on ML, automation, analytics &  
                  finance-related projects.
                </p>
              </div>
            </div>

            {/* Achievements Card */}
            <div className="bg-[#151b3d] border border-[#00d4ff]/20 p-6 rounded-xl flex gap-4 hover:border-[#00d4ff] transition">
              <div className="w-14 h-14 bg-gradient-to-br from-[#00d4ff]/20 to-[#667eea]/20 
              rounded-lg flex items-center justify-center text-[#00d4ff]">
                <Award size={28} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl">Achievements</h3>
                <p className="text-slate-400 text-sm mt-2">
                  Multiple projects built; active in hackathons & competitions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
