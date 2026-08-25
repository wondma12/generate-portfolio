import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <div className="relative inline-block">
          {/* Orbital Logo Animation */}
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-accent to-purple-600 animate-pulse">
            <div className="w-full h-full flex items-center justify-center text-4xl text-white font-bold">
              {personalInfo.name.charAt(0)}
            </div>
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Hi, I'm <span className="text-accent">{personalInfo.name}</span>
        </h1>
        <p className="text-xl md:text-2xl text-base-content/70 typing-effect">
          {personalInfo.title}
        </p>
        <motion.div
          className="mt-8 flex gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <a href="#projects" className="px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/80 transition">
            View My Work
          </a>
          <a href="#contact" className="px-6 py-3 border-2 border-accent text-accent rounded-lg hover:bg-accent hover:text-white transition">
            Contact Me
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};