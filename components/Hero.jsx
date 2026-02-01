"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/mock";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (sectionId) => {
    if (typeof window !== "undefined") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-b 
      from-[#0a0e27] to-[#151b3d] px-6 py-20"
    >
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 
      gap-12 items-center">

        {/* LEFT COLUMN */}
        <div className="flex flex-col justify-center text-center md:text-left">

          {/* Highlight */}
          <span
            className="px-5 py-1.5 text-sm font-medium rounded-full bg-[#1a2142] 
            border border-[#00d4ff]/30 text-[#00d4ff] mb-5 mx-auto md:mx-0"
          >
            Data Science & AI | IIT Ropar × IIM Amritsar
          </span>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#667eea] 
            text-transparent bg-clip-text">
              {personalInfo.name}
            </span>
          </h1>

          {/* Subheading */}
          <p
            className="text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed 
            mb-10 mx-auto md:mx-0"
          >
            Passionate about Machine Learning, Quantitative Finance, and building
            AI-driven systems that solve real-world problems.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center md:justify-start">
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-[#00d4ff] hover:bg-[#00b8e6] text-[#0a0e27] font-semibold 
              px-8 py-6 text-base flex items-center gap-2 shadow-md"
            >
              <Mail size={20} />
              Contact Me
            </Button>

            <Button
              variant="outline"
              className="border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff]/20 
              px-8 py-6 text-base shadow-md"
              onClick={() => scrollToSection("projects")}
            >
              View Projects <ArrowRight size={20} />
            </Button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6 text-[#00d4ff] justify-center md:justify-start">
            <a href={personalInfo.github} target="_blank">
              <Github className="w-7 h-7 hover:text-white transition" />
            </a>
            <a href={personalInfo.linkedin} target="_blank">
              <Linkedin className="w-7 h-7 hover:text-white transition" />
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN — IMAGE */}
        <div className="flex justify-center md:justify-end">
          <div
            className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden 
            border-4 border-[#00d4ff]/40 shadow-2xl shadow-[#00d4ff]/10
            flex justify-center items-center"
          >
            <Image
              src="/shubham1.png"
              alt="Shubham Singh"
              width={400}
              height={400}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
