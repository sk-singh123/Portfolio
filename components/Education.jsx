"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { education } from "../data/mock";

const EducationCard = ({ item }) => (
  <div className="bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-6 hover:border-[#00d4ff] hover:shadow-lg hover:shadow-[#00d4ff]/10 transition-all duration-300">
    <div className="flex items-start gap-4">
      {/* Icon */}
      <div className="w-14 h-14 bg-gradient-to-br from-[#00d4ff]/20 to-[#667eea]/20 rounded-lg flex items-center justify-center text-[#00d4ff]">
        <GraduationCap size={26} />
      </div>

      {/* Content */}
      <div>
        <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
        <p className="text-[#00d4ff] font-medium">{item.institution}</p>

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
          <p className="text-slate-300 text-sm leading-relaxed mt-4">{item.description}</p>
        )}
      </div>
    </div>
  </div>
);

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 bg-[#0a0e27] border-t border-[#00d4ff]/10 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00d4ff] text-sm font-semibold tracking-wider uppercase mb-2">
            Education
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Academic Journey
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00d4ff] to-[#667eea] mx-auto mt-4"></div>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          {education.map((item, index) => (
            <EducationCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
