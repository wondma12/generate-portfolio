import React from 'react';
import { skills } from '../../data/portfolioData';

export const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <div key={index} className="glass-card p-4 text-center hover:scale-105 transition-transform">
            <div className="text-4xl mb-2">{skill.icon}</div>
            <h3 className="font-semibold">{skill.name}</h3>
            <p className="text-sm text-base-content/60">{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
};