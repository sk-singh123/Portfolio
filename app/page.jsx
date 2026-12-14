import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Research from "@/components/Research";
import Achievements from "@/components/Achievements";
import Videos from "@/components/Videos";
import Stage from "@/components/Stage";

export default function Home() {
  return (
    <main className="relative">
      <Stage />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Videos />
      <Research />
      <Experience />
      <Skills />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
