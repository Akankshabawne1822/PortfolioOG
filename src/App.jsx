import React, { useState } from "react";
import Hero from "./Hero";
import SkillSection from "./Component/SkillSection/SkillSection";
import AboutMe from "./Component/AboutMe/AboutMe";
import Projects from "./Component/Projects/Projects";
import ContactMe from "./Component/ContactMe/ContactMe";
import Another from "./Component/Another";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="font-sans text-white bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] overflow-x-hidden">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-[#0f172a]/90 backdrop-blur-md shadow-md z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">

          {/* Logo */}
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
            Akanksha Bawane
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6">
            <li><a href="#home" className="hover:text-pink-400">Home</a></li>
            <li><a href="#about" className="hover:text-pink-400">About</a></li>
            <li><a href="#skills" className="hover:text-pink-400">Skills</a></li>
            <li><a href="#projects" className="hover:text-pink-400">Projects</a></li>
            <li><a href="#contact" className="hover:text-pink-400">Contact</a></li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden bg-[#1e293b] transition-all duration-300 ${
            isOpen ? "max-h-96 py-4" : "max-h-0 overflow-hidden"
          }`}
        >
          <div className="flex flex-col items-center space-y-4">
            <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#about" onClick={() => setIsOpen(false)}>About</a>
            <a href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Sections */}
      <div className="pt-20">
        <Hero />
        <AboutMe />
        <SkillSection />
        <Projects />
        <ContactMe />
        {/* <Another /> */}
      </div>

      {/* Footer */}
      <footer className="py-6 text-center bg-gray-900">
        © {new Date().getFullYear()} Akanksha Bawane. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
