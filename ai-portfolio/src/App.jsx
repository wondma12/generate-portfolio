import React from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Homelab } from './components/sections/Homelab';
import { Workflows } from './components/sections/Workflows';
import { Chatbot } from './components/Chatbot/Chatbot';
import './styles/index.css';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Homelab />
        <Workflows />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;