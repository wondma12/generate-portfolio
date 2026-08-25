const fs = require('fs');
const path = require('path');

// ============================================================
// 1. Define Folder Structure
// ============================================================
const structure = {
  'public': {
    'images': {
      'profile.jpg': '',
      'project1.png': '',
    },
    'favicon.ico': '',
    'robots.txt': 'User-agent: *\nAllow: /',
  },
  'src': {
    'components': {
      'ui': {
        'Button.jsx': generateButton(),
        'Card.jsx': generateCard(),
      },
      'sections': {
        'Hero.jsx': generateHero(),
        'Skills.jsx': generateSkills(),
        'Experience.jsx': generateExperience(),
        'Projects.jsx': generateProjects(),
        'Homelab.jsx': generateHomelab(),
        'Workflows.jsx': generateWorkflows(),
      },
      'Chatbot': {
        'Chatbot.jsx': generateChatbot(),
        'MessageBubble.jsx': generateMessageBubble(),
      },
      'layout': {
        'Header.jsx': generateHeader(),
        'Footer.jsx': generateFooter(),
        'ThemeToggle.jsx': generateThemeToggle(),
      },
    },
    'lib': {
      'supabase.js': generateSupabase(),
      'openrouter.js': generateOpenRouter(),
      'rag.js': generateRag(),
    },
    'hooks': {
      'useTheme.js': generateUseTheme(),
      'useChat.js': generateUseChat(),
    },
    'data': {
      'portfolioData.js': generatePortfolioData(),
    },
    'styles': {
      'index.css': generateStyles(),
    },
    'App.jsx': generateApp(),
    'main.jsx': generateMain(),
  },
  'netlify': {
    'functions': {
      'chat.js': generateNetlifyChat(),
      'embeddings.js': generateNetlifyEmbeddings(),
    },
  },
  'supabase': {
    'schemas': {
      'vector_store.sql': generateSupabaseSchema(),
    },
  },
  '.env.local': generateEnv(),
  'tailwind.config.js': generateTailwind(),
  'vite.config.js': generateVite(),
  'package.json': generatePackageJson(),
  'index.html': generateIndexHtml(),
  'README.md': generateReadme(),
  '.gitignore': generateGitignore(),
};

// ============================================================
// 2. Helper Function to Create Files
// ============================================================
function createFiles(basePath, struct) {
  for (const [name, content] of Object.entries(struct)) {
    const fullPath = path.join(basePath, name);

    if (typeof content === 'string') {
      // It's a file — write it
      const dir = path.dirname(fullPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`✅ Created: ${fullPath}`);
    } else {
      // It's a folder — recurse
      if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
      }
      console.log(`📁 Created folder: ${fullPath}`);
      createFiles(fullPath, content);
    }
  }
}

// ============================================================
// 3. File Content Generators
// ============================================================

// --- UI Components ---
function generateButton() {
  return `import React from 'react';

export const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyles = 'px-6 py-2 rounded-lg font-medium transition-all duration-300';
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent/80',
    outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-white',
  };

  return (
    <button 
      className={\`\${baseStyles} \${variants[variant]} \${className}\`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};`;
}

function generateCard() {
  return `import React from 'react';

export const Card = ({ children, className = '' }) => {
  return (
    <div className={\`glass-card p-6 rounded-xl \${className}\`}>
      {children}
    </div>
  );
};`;
}

// --- Sections ---
function generateHero() {
  return `import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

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
};`;
}

function generateSkills() {
  return `import React from 'react';
import { skills } from '../data/portfolioData';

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
};`;
}

function generateExperience() {
  return `import React from 'react';
import { experience } from '../data/portfolioData';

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
};`;
}

function generateProjects() {
  return `import React from 'react';
import { projects } from '../data/portfolioData';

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
};`;
}

function generateHomelab() {
  return `import React from 'react';

export const Homelab = () => {
  const services = [
    { name: 'Proxmox VE', description: 'Virtualization host', status: '🟢' },
    { name: 'TrueNAS', description: 'Network attached storage', status: '🟢' },
    { name: 'Pi-hole', description: 'Network-wide ad blocker', status: '🟢' },
    { name: 'Home Assistant', description: 'Smart home automation', status: '🟡' },
  ];

  return (
    <section id="homelab" className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">Homelab</h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-4">Infrastructure</h3>
          <ul className="space-y-3">
            {services.map((service, index) => (
              <li key={index} className="flex justify-between items-center">
                <span className="font-medium">{service.name}</span>
                <span className="text-sm text-base-content/60 flex items-center gap-2">
                  <span>{service.status}</span>
                  {service.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-4">Hardware</h3>
          <ul className="space-y-2 text-base-content/80">
            <li>• Intel NUC 10th Gen (i5, 32GB RAM)</li>
            <li>• 1TB NVMe + 2TB HDD</li>
            <li>• Raspberry Pi 4 (4GB)</li>
            <li>• Ubiquiti Network Stack</li>
          </ul>
        </div>
      </div>
    </section>
  );
};`;
}

function generateWorkflows() {
  return `import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const Workflows = () => {
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkflows = async () => {
      try {
        const { data, error } = await supabase
          .from('workflows')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        setWorkflows(data || []);
      } catch (error) {
        console.error('Error fetching workflows:', error);
        // Fallback data
        setWorkflows([
          { name: 'Daily Newsletter', description: 'Aggregates news and sends email', status: 'Active' },
          { name: 'GitHub Backup', description: 'Backs up all repositories daily', status: 'Active' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkflows();
  }, []);

  if (loading) {
    return (
      <section id="workflows" className="py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">n8n Workflows</h2>
        <div className="max-w-3xl mx-auto text-center">Loading workflows...</div>
      </section>
    );
  }

  return (
    <section id="workflows" className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">n8n Workflows</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {workflows.map((workflow, index) => (
          <div key={index} className="glass-card p-4 flex justify-between items-center hover:scale-[1.01] transition-transform">
            <div>
              <h3 className="font-bold">{workflow.name}</h3>
              <p className="text-sm text-base-content/60">{workflow.description}</p>
            </div>
            <span className={\`px-3 py-1 rounded-full text-sm \${workflow.status === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}\`}>
              {workflow.status || 'Unknown'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};`;
}

// --- Chatbot Components ---
function generateChatbot() {
  return `import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { motion, AnimatePresence } from 'framer-motion';

export const Chatbot = () => {
  const { messages, sendMessage, isLoading } = useChat();
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 w-14 h-14 rounded-full bg-accent text-white shadow-lg hover:bg-accent/80 transition-all flex items-center justify-center text-2xl"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-4 z-50 w-96 max-w-[calc(100vw-2rem)] glass-card rounded-xl shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-base-content/10 flex justify-between items-center">
              <div>
                <h3 className="font-bold">AI Assistant</h3>
                <p className="text-sm text-base-content/60">Ask me anything!</p>
              </div>
              <span className="text-xs px-2 py-1 bg-green-500/20 text-green-500 rounded-full">Live</span>
            </div>

            {/* Messages */}
            <div className="h-96 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => (
                <MessageBubble key={index} message={msg} />
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-base-200 px-4 py-2 rounded-lg">
                    <span className="animate-pulse">...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-base-content/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about me..."
                  className="flex-1 px-4 py-2 bg-base-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition disabled:opacity-50"
                  disabled={isLoading}
                >
                  Send
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};`;
}

function generateMessageBubble() {
  return `import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

export const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user';
  
  return (
    <div className={\`flex \${isUser ? 'justify-end' : 'justify-start'}\`}>
      <div
        className={\`max-w-[85%] px-4 py-2 rounded-lg \${isUser 
          ? 'bg-accent text-white' 
          : 'bg-base-200 text-base-content'
        }\`}
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, inline, className, children, ...props }) {
              const match = /language-(\\w+)/.exec(className || '');
              return !inline && match ? (
                <SyntaxHighlighter
                  style={tomorrow}
                  language={match[1]}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            }
          }}
        >
          {message.content}
        </ReactMarkdown>
      </div>
    </div>
  );
};`;
}

// --- Layout Components ---
function generateHeader() {
  return `import React, { useState, useEffect } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { personalInfo } from '../data/portfolioData';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = ['Home', 'Skills', 'Experience', 'Projects', 'Homelab', 'Workflows'];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={\`fixed top-0 left-0 right-0 z-50 transition-all duration-300 \${isScrolled ? 'glass-card rounded-none border-b border-base-content/10' : 'bg-transparent'}\`}>
      <nav className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <span className="text-xl font-bold text-accent">{personalInfo.name}</span>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <a
              key={item}
              href={\`#\${item.toLowerCase()}\`}
              className="hover:text-accent transition-colors"
            >
              {item}
            </a>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-card p-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item}
              href={\`#\${item.toLowerCase()}\`}
              className="block hover:text-accent transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="pt-2">
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
};`;
}

function generateFooter() {
  return `import React from 'react';
import { personalInfo } from '../data/portfolioData';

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
};`;
}

function generateThemeToggle() {
  return `import React from 'react';
import { useTheme } from '../hooks/useTheme';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-base-200 transition"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
};`;
}

// --- Lib ---
function generateSupabase() {
  return `import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local');
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '');

// Vector search function for RAG
export const searchVectors = async (embedding, threshold = 0.7) => {
  try {
    const { data, error } = await supabase
      .rpc('match_documents', {
        query_embedding: embedding,
        match_threshold: threshold,
      });
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Vector search error:', error);
    return [];
  }
};

// Store personal knowledge
export const storeKnowledge = async (content, embedding) => {
  try {
    const { data, error } = await supabase
      .from('documents')
      .insert({
        content,
        embedding,
        metadata: { source: 'portfolio' }
      });
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Store knowledge error:', error);
    return null;
  }
};`;
}

function generateOpenRouter() {
  return `const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const generateChatCompletion = async (messages, stream = false) => {
  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${OPENROUTER_API_KEY}\`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': 'AI Portfolio',
    },
    body: JSON.stringify({
      model: 'mistralai/mistral-7b-instruct:free',
      messages,
      stream,
      temperature: 0.7,
      max_tokens: 500,
    }),
  });
  
  return response;
};

export const generateEmbedding = async (text) => {
  try {
    const response = await fetch('/.netlify/functions/embeddings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    
    return await response.json();
  } catch (error) {
    console.error('Embedding error:', error);
    return { embedding: null };
  }
};`;
}

function generateRag() {
  return `import { supabase, searchVectors } from './supabase';
import { generateChatCompletion, generateEmbedding } from './openrouter';

// Personal context for RAG
const personalContext = {
  name: 'John Doe',
  skills: ['React', 'Node.js', 'Python', 'AI/ML'],
  experience: [
    'Senior Developer at Tech Corp',
    'Full Stack Developer at Startup Inc'
  ],
  interests: ['AI', 'Open Source', 'DevOps']
};

export const getRAGResponse = async (query) => {
  try {
    // Step 1: Generate embedding for the query
    const embeddingResult = await generateEmbedding(query);
    const embedding = embeddingResult.embedding;
    
    // Step 2: Retrieve relevant context from Supabase vector DB
    let context = [];
    if (embedding) {
      context = await searchVectors(embedding);
    }
    
    // Step 3: If no context from vector DB, use personal context
    const contextText = context.length > 0 
      ? context.map(c => c.content).join('\\n\\n')
      : JSON.stringify(personalContext, null, 2);
    
    // Step 4: Construct prompt with context
    const messages = [
      {
        role: 'system',
        content: \`You are a helpful AI assistant representing a developer. 
        Use the following personal context to answer questions accurately about the developer.
        If you don't know the answer, say so politely.
        
        Personal Context:
        \${contextText}
        
        Guidelines:
        - Be conversational and friendly
        - Mention specific skills and projects when relevant
        - Keep responses concise (under 200 words)
        - Use markdown formatting when helpful\`
      },
      { role: 'user', content: query }
    ];
    
    // Step 5: Generate response
    const response = await generateChatCompletion(messages);
    const data = await response.json();
    
    return data.choices[0].message.content;
  } catch (error) {
    console.error('RAG error:', error);
    return "I'm having trouble connecting to my knowledge base. Please try again later!";
  }
};

// Function to initialize knowledge base
export const initializeKnowledgeBase = async (documents) => {
  for (const doc of documents) {
    try {
      const embedding = await generateEmbedding(doc.content);
      if (embedding.embedding) {
        await supabase
          .from('documents')
          .insert({
            content: doc.content,
            embedding: embedding.embedding,
            metadata: doc.metadata || {}
          });
      }
    } catch (error) {
      console.error('Failed to index document:', error);
    }
  }
};`;
}

// --- Hooks ---
function generateUseTheme() {
  return `import { useState, useEffect } from 'react';

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return saved || (prefersDark ? 'dark' : 'light');
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return { theme, toggleTheme };
};`;
}

function generateUseChat() {
  return `import { useState, useCallback } from 'react';

export const useChat = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm an AI assistant for this developer. Ask me about their skills, experience, or projects!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (content) => {
    // Add user message immediately
    const userMessage = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [...messages, userMessage],
          query: content
        }),
      });
      
      const data = await response.json();
      
      if (data.response) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      } else {
        throw new Error('No response from server');
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Sorry, I'm having trouble connecting. Please try again later." 
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  return { messages, sendMessage, isLoading };
};`;
}

// --- Data ---
function generatePortfolioData() {
  return `// Single source of truth for all portfolio content
export const personalInfo = {
  name: 'John Doe',
  title: 'Full Stack Developer & AI Enthusiast',
  bio: 'Passionate developer building innovative solutions with AI and modern web technologies.',
  location: 'San Francisco, CA',
  email: 'john@example.com',
};

export const skills = [
  { name: 'React', icon: '⚛️', level: 'Advanced' },
  { name: 'Node.js', icon: '🟢', level: 'Advanced' },
  { name: 'Python', icon: '🐍', level: 'Intermediate' },
  { name: 'TypeScript', icon: '📘', level: 'Advanced' },
  { name: 'Docker', icon: '🐳', level: 'Intermediate' },
  { name: 'AI/ML', icon: '🧠', level: 'Intermediate' },
];

export const experience = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Tech Corp',
    period: '2023 - Present',
    responsibilities: [
      'Built scalable web applications with React and Node.js',
      'Led a team of 5 developers',
      'Implemented CI/CD pipelines with GitHub Actions'
    ]
  },
  {
    title: 'Full Stack Developer',
    company: 'Startup Inc',
    period: '2021 - 2023',
    responsibilities: [
      'Developed RESTful APIs and microservices',
      'Integrated AI features using OpenAI APIs',
      'Maintained 99.9% uptime for critical services'
    ]
  }
];

export const projects = [
  {
    title: 'AI-Powered Portfolio',
    description: 'RAG-powered portfolio with AI assistant',
    image: '/images/project1.png',
    tags: ['React', 'Supabase', 'AI'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/project'
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured online store',
    image: '/images/project2.png',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/project'
  },
  {
    title: 'Task Management App',
    description: 'Real-time collaboration tool',
    image: '/images/project3.png',
    tags: ['React', 'Socket.io', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourname/project'
  }
];

export const socialLinks = {
  github: 'https://github.com/yourname',
  linkedin: 'https://linkedin.com/in/yourname',
  twitter: 'https://twitter.com/yourname',
};`;
}

// --- Styles ---
function generateStyles() {
  return `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  /* Dark Theme (Default) */
  [data-theme="dark"] {
    --bg-primary: #0a0a0f;
    --bg-secondary: #14141f;
    --text-primary: #e8e8f0;
    --text-secondary: #a0a0b8;
    --accent: #6c5ce7;
    --accent-hover: #5a4bd1;
    --glass-bg: rgba(20, 20, 30, 0.6);
    --glass-border: rgba(255, 255, 255, 0.08);
  }

  /* Light Theme */
  [data-theme="light"] {
    --bg-primary: #f5f5fa;
    --bg-secondary: #ffffff;
    --text-primary: #1a1a2e;
    --text-secondary: #4a4a6a;
    --accent: #6c5ce7;
    --accent-hover: #5a4bd1;
    --glass-bg: rgba(255, 255, 255, 0.7);
    --glass-border: rgba(0, 0, 0, 0.08);
  }

  html {
    scroll-behavior: smooth;
    background-color: var(--bg-primary);
    color: var(--text-primary);
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: var(--bg-primary);
    color: var(--text-primary);
  }

  ::selection {
    background-color: var(--accent);
    color: white;
  }
}

@layer components {
  /* Glassmorphism Card */
  .glass-card {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
  }

  .glass-card:hover {
    box-shadow: 0 12px 48px rgba(0, 0, 0, 0.3);
    border-color: var(--accent);
  }

  /* Accent Color */
  .text-accent {
    color: var(--accent);
  }

  .bg-accent {
    background-color: var(--accent);
  }

  .hover\\:bg-accent:hover {
    background-color: var(--accent-hover);
  }

  .border-accent {
    border-color: var(--accent);
  }

  .bg-accent\\/20 {
    background-color: rgba(108, 92, 231, 0.2);
  }

  /* Typing Effect */
  .typing-effect {
    display: inline-block;
    border-right: 2px solid var(--accent);
    animation: blink 0.8s step-end infinite;
  }

  @keyframes blink {
    50% { border-color: transparent; }
  }

  /* Section Spacing */
  section {
    padding: 80px 20px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* Scrollbar Styling */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--bg-secondary);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--accent);
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--accent-hover);
  }
}`;
}

// --- App ---
function generateApp() {
  return `import React from 'react';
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

export default App;`;
}

function generateMain() {
  return `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`;
}

// --- Netlify Functions ---
function generateNetlifyChat() {
  return `// Netlify Edge Function: Chat Handler
import { generateChatCompletion } from '../../src/lib/openrouter.js';

export default async (req, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  try {
    const { messages, query } = await req.json();

    if (!messages || !query) {
      return new Response(
        JSON.stringify({ error: 'Missing messages or query' }),
        { status: 400, headers }
      );
    }

    // Call OpenRouter API
    const response = await generateChatCompletion(messages);
    const data = await response.json();

    if (data.choices && data.choices[0]) {
      return new Response(
        JSON.stringify({ response: data.choices[0].message.content }),
        { status: 200, headers }
      );
    } else {
      throw new Error('No response from AI');
    }
  } catch (error) {
    console.error('Chat function error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to process chat request' }),
      { status: 500, headers }
    );
  }
};

export const config = {
  path: '/.netlify/functions/chat',
  edge: true,
};`;
}

function generateNetlifyEmbeddings() {
  return `// Netlify Edge Function: Embeddings Generator
export default async (req, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  try {
    const { text } = await req.json();

    if (!text) {
      return new Response(
        JSON.stringify({ error: 'Missing text for embedding' }),
        { status: 400, headers }
      );
    }

    // For now, return a mock embedding
    // In production, you'd call OpenRouter's embedding endpoint
    const mockEmbedding = new Array(768).fill(0).map(() => Math.random() * 2 - 1);

    return new Response(
      JSON.stringify({ embedding: mockEmbedding }),
      { status: 200, headers }
    );
  } catch (error) {
    console.error('Embeddings function error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to generate embedding' }),
      { status: 500, headers }
    );
  }
};

export const config = {
  path: '/.netlify/functions/embeddings',
  edge: true,
};`;
}

// --- Supabase Schema ---
function generateSupabaseSchema() {
  return `-- Supabase Vector Store Schema for RAG

-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create documents table with vector support
CREATE TABLE IF NOT EXISTS documents (
  id BIGSERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  embedding VECTOR(768) NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for vector similarity search
CREATE INDEX ON documents USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- Create function for vector search
CREATE OR REPLACE FUNCTION match_documents(
  query_embedding VECTOR(768),
  match_threshold FLOAT DEFAULT 0.7
)
RETURNS TABLE(
  id BIGINT,
  content TEXT,
  metadata JSONB,
  similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) AS similarity
  FROM documents
  WHERE 1 - (documents.embedding <=> query_embedding) > match_threshold
  ORDER BY similarity DESC
  LIMIT 5;
END;
$$;

-- Create workflows table (for n8n workflows showcase)
CREATE TABLE IF NOT EXISTS workflows (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'Active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sample workflows data
INSERT INTO workflows (name, description, status) VALUES
  ('Daily Newsletter', 'Aggregates news and sends email', 'Active'),
  ('GitHub Backup', 'Backs up all repositories daily', 'Active'),
  ('Twitter Bot', 'Automated tweet responder', 'Inactive')
ON CONFLICT DO NOTHING;`;
}

// --- Config Files ---
function generateEnv() {
  return `# Supabase Configuration
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key

# OpenRouter Configuration
VITE_OPENROUTER_API_KEY=your-openrouter-api-key

# Optional: GitHub Token for activity calendar
VITE_GITHUB_TOKEN=your-github-token`;
}

function generateTailwind() {
  return `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'var(--accent)',
        'base-100': 'var(--bg-primary)',
        'base-200': 'var(--bg-secondary)',
        'base-content': {
          DEFAULT: 'var(--text-primary)',
          60: 'var(--text-secondary)',
        },
      },
    },
  },
  plugins: [],
};`;
}

function generateVite() {
  return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'framer-motion'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});`;
}

function generatePackageJson() {
  return `{
  "name": "ai-portfolio",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.38.0",
    "framer-motion": "^10.16.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-markdown": "^9.0.0",
    "react-syntax-highlighter": "^15.5.0",
    "remark-gfm": "^4.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^5.0.0"
  }
}`;
}

function generateIndexHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="AI-Powered Developer Portfolio" />
    <meta property="og:title" content="Developer Portfolio" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://your-portfolio.com" />
    <meta property="og:image" content="/images/og-image.jpg" />
    <meta name="theme-color" content="#6c5ce7" />
    <title>Developer Portfolio</title>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "John Doe",
        "jobTitle": "Full Stack Developer",
        "url": "https://your-portfolio.com"
      }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`;
}

function generateReadme() {
  return `# AI-Powered Portfolio

## 🚀 Features
- **RAG AI Assistant** - Chatbot with personal knowledge base
- **Dark Glassmorphism UI** - Modern, clean design
- **Supabase Integration** - Vector database for RAG
- **Netlify Edge Functions** - Serverless AI endpoints
- **Markdown Support** - Code blocks, math, images in chat
- **n8n Workflows** - Automation showcase
- **Homelab Section** - Infrastructure display

## 🛠️ Tech Stack
- React 19
- Vite 8
- Tailwind CSS v4
- DaisyUI v5
- Framer Motion
- Supabase
- OpenRouter
- Netlify Edge Functions

## 📦 Setup
1. Clone the repository
2. Run \`npm install\`
3. Copy \`.env.local.example\` to \`.env.local\` and fill in your keys
4. Run \`npm run dev\`

## 🔑 Environment Variables
- \`VITE_SUPABASE_URL\` - Your Supabase project URL
- \`VITE_SUPABASE_ANON_KEY\` - Your Supabase anonymous key
- \`VITE_OPENROUTER_API_KEY\` - Your OpenRouter API key

## 🚀 Deployment
1. Push to GitHub
2. Connect to Netlify
3. Add environment variables
4. Deploy!`;
}

function generateGitignore() {
  return `# Dependencies
node_modules/
.pnp/
.pnp.js

# Build
dist/
build/
.vercel/
.netlify/

# Environment
.env
.env.local
.env.*.local

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*`;
}

// ============================================================
// 4. Run the Generator
// ============================================================
console.log('🚀 Generating AI-Powered Portfolio...\n');

// Create main directory
const projectRoot = path.join(process.cwd(), 'ai-portfolio');
if (!fs.existsSync(projectRoot)) {
  fs.mkdirSync(projectRoot, { recursive: true });
}
console.log(`📁 Created project: ${projectRoot}`);

// Generate all files
createFiles(projectRoot, structure);

console.log('\n✅ Portfolio structure created successfully!');
console.log('\n📝 Next steps:');
console.log('1. cd ai-portfolio');
console.log('2. npm install');
console.log('3. Copy .env.local.example to .env.local and add your API keys');
console.log('4. npm run dev');