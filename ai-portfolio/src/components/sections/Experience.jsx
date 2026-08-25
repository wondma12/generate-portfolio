import React from 'react';
import { experience } from '../../data/portfolioData';

export const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">Experience</h2>
      <div className="max-w-3xl mx-auto space-y-6">
        {experience.map((exp, index) => (
          <div key={index} className="glass-card p-6 hover:scale-[1.02] transition-transform">
            <h3 className="text-xl font-bold">{exp.title}</h3>
            <p className="text-accent">{exp.company}</p>
            <p className="text-sm text-base-content/60">{exp.period}</p>
            <ul className="mt-4 list-disc list-inside text-base-content/80 space-y-1">
              {exp.responsibilities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};