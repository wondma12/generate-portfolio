// Single source of truth for all portfolio content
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
};