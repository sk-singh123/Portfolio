"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, MapPin, Send } from "lucide-react";
import { personalInfo } from "../data/mock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-[#0a0e27] px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00d4ff] text-sm font-semibold tracking-wider uppercase mb-2">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00d4ff] to-[#667eea] mx-auto mt-4"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* LEFT — Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Let’s talk about your project
              </h3>
              <p className="text-slate-300 leading-relaxed">
                I’m always open to discussing new opportunities, working with
                ambitious teams, or collaborating on innovative ideas.
              </p>
            </div>

            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-6 hover:border-[#00d4ff] hover:shadow-md hover:shadow-[#00d4ff]/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-[#00d4ff]/20 rounded-lg flex items-center justify-center text-[#00d4ff] group-hover:scale-110 transition">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Email</p>
                  <p className="text-white font-semibold">{personalInfo.email}</p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-6 hover:border-[#00d4ff] hover:shadow-md hover:shadow-[#00d4ff]/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-[#00d4ff]/20 rounded-lg flex items-center justify-center text-[#00d4ff] group-hover:scale-110 transition">
                  <Github size={22} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">GitHub</p>
                  <p className="text-white font-semibold">@sk-singh123</p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-6 hover:border-[#00d4ff] hover:shadow-md hover:shadow-[#00d4ff]/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-[#00d4ff]/20 rounded-lg flex items-center justify-center text-[#00d4ff] group-hover:scale-110 transition">
                  <Linkedin size={22} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">LinkedIn</p>
                  <p className="text-white font-semibold">
                    Shubham Kumar Singh
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-6">
                <div className="w-12 h-12 bg-[#00d4ff]/20 rounded-lg flex items-center justify-center text-[#00d4ff]">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Location</p>
                  <p className="text-white font-semibold">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Contact Form */}
          <div className="bg-[#151b3d] border border-[#00d4ff]/20 rounded-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">
                  Your Name
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">
                  Your Email
                </label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">
                  Your Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell me about your project or say hi!"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#00d4ff] hover:bg-[#00b8e6] text-[#0a0e27] font-semibold py-6 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
