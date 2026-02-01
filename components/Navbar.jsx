"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/mock";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0e27]/90 backdrop-blur-xl border-b border-[#00d4ff]/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1
          className="text-2xl font-bold text-white cursor-pointer"
          onClick={() => scrollToSection("home")}
        >
          Shubham<span className="text-[#00d4ff]">.</span>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-slate-300 font-medium">
          {[
            ["about", "About"],
            ["skills", "Skills"],
            ["projects", "Projects"],
            ["education", "Education"],
            ["experience", "Experience"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="hover:text-[#00d4ff] transition-colors"
            >
              {label}
            </button>
          ))}

          {/* Social Icons */}
          <div className="flex items-center gap-4 ml-6 text-[#00d4ff]">
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <Github className="w-5 h-5 hover:text-white transition" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="w-5 h-5 hover:text-white transition" />
            </a>
            <a href={`mailto:${personalInfo.email}`} target="_blank" rel="noreferrer">
              <Mail className="w-5 h-5 hover:text-white transition" />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-300"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0e27]/95 border-t border-[#00d4ff]/10 py-4 px-6 space-y-4">
          {[
            ["about", "About"],
            ["skills", "Skills"],
            ["projects", "Projects"],
            ["education", "Education"],
            ["experience", "Experience"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="block w-full text-left text-slate-300 text-lg py-2 hover:text-[#00d4ff] transition"
            >
              {label}
            </button>
          ))}

          <div className="flex items-center gap-6 pt-4 text-[#00d4ff]">
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <Github className="w-6 h-6 hover:text-white transition" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="w-6 h-6 hover:text-white transition" />
            </a>
            <a href={`mailto:${personalInfo.email}`} target="_blank" rel="noreferrer">
              <Mail className="w-6 h-6 hover:text-white transition" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
