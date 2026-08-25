import React from 'react';
import { projects } from '../../data/portfolioData';

export const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div key={index} className="glass-card overflow-hidden hover:scale-[1.02] transition-transform">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="text-base-content/70 text-sm mt-2">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-accent/20 rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-4">
                <a href={project.liveUrl} className="text-accent hover:underline">Live Demo</a>
                <a href={project.githubUrl} className="text-accent hover:underline">GitHub</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};