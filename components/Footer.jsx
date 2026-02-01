"use client";

import React from "react";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { personalInfo } from "../data/mock";

const Footer = () => {
  return (
    <footer className="bg-[#0a0e27] border-t border-[#00d4ff]/10 py-10 px-6 mt-20">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        
        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-[#00d4ff]">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Github className="w-6 h-6" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Linkedin className="w-6 h-6" />
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-white transition"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-slate-400 text-sm flex items-center justify-center gap-2">
          Built with passion by 
          <span className="text-white font-semibold">
            {personalInfo.name}
          </span>
          <Heart className="w-4 h-4 text-[#ff4d6d]" />
        </p>

        <p className="text-slate-500 text-xs">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
