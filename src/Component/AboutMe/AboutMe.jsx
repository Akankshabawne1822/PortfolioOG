import React from "react";
import { motion } from "framer-motion";

function AboutMe() {
  return (
    <section
      id="about"
      className="py-20 max-w-6xl mx-auto px-6 text-white"
    >
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center mb-14 tracking-wide"
      >
        About Me
      </motion.h2>

      {/* 50-50 Layout */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12">

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <img
            src="Resourses/WhatsApp Image 2025-06-14 at 14.09.53_10853fb5.jpg"
            alt="Akanksha Bawane"
            className="rounded-2xl w-72 h-72 object-cover shadow-xl border-4 border-white hover:scale-105 transition-transform duration-300"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full md:w-1/2"
        >
          <p className="text-lg leading-relaxed text-gray-200">
            Hello! I'm{" "}
            <span className="font-semibold text-blue-400">
              Akanksha Hiralal Bawane
            </span>
            , a passionate
            <span className="font-semibold"> Java Full Stack Developer</span> with
            hands-on experience in building responsive and user-friendly web
            applications using{" "}
            <span className="text-blue-400">
              ReactJS, Tailwind CSS, Java, Spring Boot, and MySQL
            </span>.
            <br />
            <br />
            I completed my{" "}
            <span className="font-semibold">
              B.Sc. in Computer Science (2025)
            </span>{" "}
            from RTMNU University. My goal is to create efficient, scalable, and
            visually appealing applications with clean UI/UX and strong backend
            logic. <br />
            I love turning ideas into reality through code.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutMe;
