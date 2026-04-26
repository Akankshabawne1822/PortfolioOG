import React from "react";
import { FaReact, FaJava, FaDocker } from "react-icons/fa";
import { SiTailwindcss, SiFirebase, SiMongodb, SiSpringboot } from "react-icons/si";

function Projects() {
  const projects = [
    {
      title: "Hospital Management",
      icon: <FaReact className="text-cyan-400" />,
      desc: "Healthcare platform using React, Tailwind & Firebase for real-time booking.",
      img: "https://via.placeholder.com/400x200",
      tech: [
        <FaReact className="text-cyan-400" />,
        <SiTailwindcss className="text-sky-400" />,
        <SiFirebase className="text-yellow-400" />,
      ],
    },
    {
      title: "Photography Portfolio",
      icon: <FaReact className="text-cyan-400" />,
      desc: "Modern photography showcase using React & Tailwind.",
      img: "https://via.placeholder.com/400x200",
      tech: [
        <FaReact className="text-cyan-400" />,
        <SiTailwindcss className="text-sky-400" />,
      ],
    },
    {
      title: "FoodNFun Backend",
      icon: <FaJava className="text-red-400" />,
      desc: "Microservices backend using Java, Spring Boot & Docker.",
      img: "https://via.placeholder.com/400x200",
      tech: [
        <FaJava className="text-red-400" />,
        <SiSpringboot className="text-green-400" />,
        <SiMongodb className="text-green-500" />,
        <FaDocker className="text-blue-400" />,
      ],
    },
    {
      title: "FoodNFun Backend",
      icon: <FaJava className="text-red-400" />,
      desc: "Microservices backend using Java, Spring Boot & Docker.",
      img: "https://via.placeholder.com/400x200",
      tech: [
        <FaJava className="text-red-400" />,
        <SiSpringboot className="text-green-400" />,
        <SiMongodb className="text-green-500" />,
        <FaDocker className="text-blue-400" />,
      ],
    },
  ];

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">
        My Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-[#0f172a] border border-white/10 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-500 hover:-translate-y-2"
          >
            {/* Image */}
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-6">
              
              {/* TITLE WITH ICON */}
              <div className="flex items-center gap-3">
                <span className="text-2xl">{p.icon}</span>
                <h3 className="text-xl font-semibold text-white">
                  {p.title}
                </h3>
              </div>

              <p className="text-gray-400 mt-2">
                {p.desc}
              </p>

              {/* TECH ICONS */}
              <div className="flex gap-4 mt-4 text-2xl">
                {p.tech.map((icon, index) => (
                  <span
                    key={index}
                    className="hover:scale-125 transition duration-300"
                  >
                    {icon}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;