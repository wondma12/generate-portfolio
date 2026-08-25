import React from 'react';
import { personalInfo } from '../../data/portfolioData';

export const Footer = () => {
  return (
    <footer className="py-8 text-center text-base-content/60 border-t border-base-content/10">
      <p>© {new Date().getFullYear()} {personalInfo.name}. Built with React, Vite, and Supabase.</p>
      <div className="flex justify-center gap-4 mt-2">
        <a href="#" className="hover:text-accent transition">GitHub</a>
        <a href="#" className="hover:text-accent transition">LinkedIn</a>
        <a href="#" className="hover:text-accent transition">Twitter</a>
      </div>
    </footer>
  );
};