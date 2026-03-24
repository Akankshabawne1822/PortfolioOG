import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
   <>
   
    <section className="min-h-screen text-white flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-20 bg-transparent overflow-hidden">
      
      
      {/* Left Content */}
      <div>
        <motion.h1
          className="text-6xl font-extrabold leading-tight"
          initial={{ opacity: 0, scale: 0.8, y: -50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Hello, I'm <br />
          <motion.span
            className="bg-gradient-to-r from-pink-500 via-red-500 to-purple-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          >
            Akanksha Bawne
            <br />
            A Front end Developer
          </motion.span>
        </motion.h1>

        <motion.p
          className="text-gray-300 mt-6 max-w-lg text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Passionate about crafting elegant web experiences, combining clean code
          with creative UI/UX to build designs that truly stand out.
        </motion.p>

        <motion.button
          className="mt-8 px-8 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold rounded-xl shadow-lg backdrop-blur-md hover:from-red-500 hover:to-pink-500 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          Creator Journey
        </motion.button>
      </div>

      {/* Right Side Timeline dots */}
      {/* <div className="flex flex-col items-center space-y-6 pr-10">
        <motion.span
          className="w-4 h-4 rounded-full bg-pink-500 shadow-lg shadow-pink-500/50"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 2 }}
        ></motion.span>
        <motion.span
          className="w-4 h-4 rounded-full border-2 border-pink-500 shadow-md shadow-pink-500/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.3 }}
        ></motion.span>
        <motion.span
          className="w-4 h-4 rounded-full border-2 border-pink-500 shadow-md shadow-pink-500/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.6 }}
        ></motion.span>
      </div> */}
      </section>
</>
  );
}
