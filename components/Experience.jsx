"use client";

import React from "react";
import { Briefcase, Calendar, MapPin, Award } from "lucide-react";
import { experience } from "../data/mock";

const ExperienceCard = ({ item }) => (
  <div className="bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-6 hover:border-[#00d4ff] hover:shadow-lg hover:shadow-[#00d4ff]/10 transition-all duration-300">
    <div className="flex items-start gap-4">
      {/* Icon */}
      <div className="w-14 h-14 bg-gradient-to-br from-[#00d4ff]/20 to-[#667eea]/20 rounded-lg flex items-center justify-center text-[#00d4ff]">
        <Briefcase size={26} />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-xl font-semibold text-white">
          {item.role}
        </h3>
        <p className="text-[#00d4ff] font-medium">
          {item.company}
        </p>

        <div className="flex items-center gap-3 text-slate-400 text-sm mt-3">
          <Calendar size={16} />
          <span>
            {item.startYear} – {item.endYear}
          </span>
        </div>

        <div className="flex items-center gap-3 text-slate-400 text-sm mt-2">
          <MapPin size={16} />
          <span>{item.location}</span>
        </div>

        {item.description && (
          <p className="text-slate-300 text-sm leading-relaxed mt-4">
            {item.description}
          </p>
        )}

        {/* Achievements if included */}
        {item.achievements && item.achievements.length > 0 && (
          <div className="mt-4 space-y-2">
            {item.achievements.map((achievement, i) => (
              <div key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                <Award size={16} className="text-[#00d4ff] mt-1" />
                <span>{achievement}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-[#0a0e27] border-t border-[#00d4ff]/10 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00d4ff] text-sm font-semibold tracking-wider uppercase mb-2">
            Experience
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00d4ff] to-[#667eea] mx-auto mt-4"></div>
        </div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {experience.map((item, index) => (
            <ExperienceCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
