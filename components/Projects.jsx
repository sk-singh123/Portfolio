"use client";

import React from "react";
import { ExternalLink, Github, TrendingUp } from "lucide-react";
import { projects } from "../data/mock";
import { Button } from "@/components/ui/button";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-[#151b3d] border-t border-[#00d4ff]/10 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00d4ff] text-sm font-semibold tracking-wider uppercase mb-2">
            Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            What I’ve Built
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00d4ff] to-[#667eea] mx-auto mt-4"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-[#0a0e27] border border-[#00d4ff]/20 rounded-xl overflow-hidden 
              hover:border-[#00d4ff] hover:shadow-xl hover:shadow-[#00d4ff]/10 transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-[#00d4ff]/90 text-[#0a0e27] px-3 py-1 text-xs rounded-full font-semibold flex items-center gap-1">
                  <TrendingUp size={14} />
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-[#1a2142] border border-[#00d4ff]/20 text-[#00d4ff]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-4">
                  <Button
                    asChild
                    className="bg-[#00d4ff] hover:bg-[#00b8e6] text-[#0a0e27] font-semibold text-sm px-4 py-2"
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff]/20 text-sm px-4 py-2"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
