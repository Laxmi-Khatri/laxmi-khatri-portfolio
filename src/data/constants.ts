import React from 'react';
import {
  Users,
  Cpu,
  Zap,
  Cloud,
  Code2,
  MessageSquare,
  Bot,
  Database,
  Blocks,
  Sparkles,
  Hexagon,
} from 'lucide-react';

export const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
];

export type NavLink = { name: string; href: string };
export const NAV_LINKS: NavLink[] = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export type Highlight = { icon: React.ReactNode; title: string; desc: string };
export const HIGHLIGHTS: Highlight[] = [
  { icon: React.createElement(Users, { className: 'text-violet', size: 24 }), title: 'Team Leadership', desc: 'Led 5+ developers across 4 concurrent products.' },
  { icon: React.createElement(Cpu, { className: 'text-magenta', size: 24 }), title: 'AI Integration', desc: 'Gemini AI, OpenAI, LLM-based automation pipelines.' },
  { icon: React.createElement(Zap, { className: 'text-violet', size: 24 }), title: 'Real-Time Systems', desc: 'Socket.IO, Kafka event streaming, low-latency.' },
  { icon: React.createElement(Cloud, { className: 'text-magenta', size: 24 }), title: 'Cloud DevOps', desc: 'AWS (S3, EC2), Docker, CI/CD, Linux Server Admin.' },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
};
export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Senior Full Stack Developer',
    company: 'Codebird Technologies Pvt. Ltd.',
    period: 'Sep 2024 – Feb 2026',
    location: 'Jaipur, India',
    highlights: [
      'Scaled backend infrastructure to support 1.2 million users with 99.99% uptime during peak traffic.',
      'Led a team of 5+ developers across 4 concurrent Telegram Mini App game products.',
      'Designed scalable system architecture and REST/GraphQL APIs documented with Swagger/OpenAPI.',
      'Engineered AI crypto news platform (Gemini AI, GraphQL, AWS S3) white-labeled for enterprise clients.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Orion InfoSolutions',
    period: 'Jun 2021 – Aug 2024',
    location: 'Jaipur, India',
    highlights: [
      'Modernized legacy PHP/jQuery gaming platforms into real-time MERN-stack applications.',
      'Spearheaded development of multi-game suite and sports betting sites serving global clients.',
      'Managed Linux server administration (security hardening, deployment pipelines, uptime monitoring).',
      'Developed Stack Voice - a hierarchical group voice calling app using Agora SDK.',
    ],
  },
  {
    role: 'PHP Web Developer',
    company: 'Finance Clinics',
    period: 'Jul 2020 – Jun 2021',
    location: 'Jaipur, India',
    highlights: [
      'Built full-stack home lab sample collection site with Twilio WhatsApp API for automated notifications.',
      'Designed role-based admin panel managing diagnostic tests and dynamic pricing configurations.',
      'Delivered end-to-end solution independently within a startup environment.',
    ],
  },
];

export type TechBadge = {
  name: string;
  icon?: string;
  lucide?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color?: string;
  invert?: boolean;
};

export const TECH_ROW_1: TechBadge[] = [
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'GraphQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg' },
  { name: 'Socket.IO', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg' },
  { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Kafka', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg' },
];

export const TECH_ROW_2: TechBadge[] = [
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', invert: true },
  { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg' },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
  { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'GitHub Actions', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg' },
  { name: 'Nginx', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg' },
  { name: 'Gemini AI', lucide: Sparkles, color: '#8b5cf6' },
  { name: 'OpenAI', lucide: Bot, color: '#10a37f' },
  { name: 'Web3', lucide: Hexagon, color: '#f6851b' },
  { name: 'Swagger', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg' },
];

export type ProjectItem = {
  title: string;
  metric: string;
  desc: string;
  tech: string[];
  link: string;
  highlight?: boolean;
};
export const PROJECTS: ProjectItem[] = [
  {
    title: 'Telegram Web App Games',
    metric: '12 Million Users',
    desc: 'Architected full game loop: tapping, quests, mining levels, social verifications, leaderboards, and crypto wallet withdrawal across 4 live bots.',
    tech: ['Node.js', 'TypeScript', 'Kafka', 'React', 'MongoDB'],
    link: 'https://t.me/DanukiKai_bot',
    highlight: true,
  },
  {
    title: 'CoinShorts - AI Crypto News',
    metric: '500+ Articles/Day',
    desc: 'Aggregated news pipeline using Gemini AI to rewrite articles with sentiment tagging under 60 words. White-labeled for enterprise clients.',
    tech: ['Gemini AI', 'GraphQL', 'AWS S3', 'React', 'Node.js'],
    link: 'https://app.coinshorts.in',
  },
  {
    title: 'Multi-Game Casino Platform',
    metric: '50,000+ Active Players',
    desc: 'Real-money platform featuring Dragon Tiger, Poker, Roulette, and more. Sub-100ms game response time with Agora voice messaging.',
    tech: ['Socket.IO', 'MongoDB', 'Agora', 'Express.js'],
    link: 'https://gold3patti.com',
  },
  {
    title: 'Real-Time Sports Wagering',
    metric: 'Live Betting',
    desc: 'Live bet markets, profit/loss visibility, casino API integration, and multi-level operator settlement with Swagger documented endpoints.',
    tech: ['Node.js', 'Socket.IO', 'React', 'Swagger'],
    link: 'https://run999.live',
  },
  {
    title: 'Stack Voice - Group Calling',
    metric: 'RBAC Hierarchy',
    desc: 'Multi-room voice app with super admin/admin/user roles, invite links, real-time blocking, and quota management.',
    tech: ['Agora SDK', 'Node.js', 'MongoDB', 'Socket.IO'],
    link: '#',
  },
  {
    title: 'Home Lab Collection Platform',
    metric: 'Automated Workflow',
    desc: 'Full-stack sample collection platform with Twilio WhatsApp API for order notifications and back-office portal.',
    tech: ['PHP', 'MySQL', 'Twilio API', 'JavaScript'],
    link: '#',
  },
];

export type SkillCategory = { title: string; skills: string[] };
export const SKILL_CATEGORIES: SkillCategory[] = [
  { title: 'Languages', skills: ['JavaScript (ES6+)', 'TypeScript', 'PHP', 'HTML5', 'CSS3', 'SQL'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'Laravel'] },
  { title: 'Frontend', skills: ['React.js', 'Next.js', 'Angular', 'Tailwind CSS', 'jQuery'] },
  { title: 'Databases', skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase Firestore', 'Supabase'] },
  { title: 'Cloud & DevOps', skills: ['Docker', 'AWS (S3, EC2)', 'GitHub Actions', 'Linux Server Admin', 'Nginx', 'Render'] },
  { title: 'AI & Blockchain', skills: ['Gemini AI', 'OpenAI API', 'Web3', 'Telegram Mini Apps', 'Prompt Engineering'] },
  { title: 'API & Messaging', skills: ['REST APIs', 'GraphQL', 'Socket.IO', 'Kafka', 'Swagger/OpenAPI', 'Agora SDK'] },
  { title: 'Security', skills: ['JWT', 'OAuth2', 'RBAC', 'OWASP Top 10', 'HTTPS/TLS'] },
  { title: 'Tools', skills: ['Git/GitHub', 'Postman', 'Docker', 'VS Code', 'PM2', 'Jest'] },
];

export type StatItem = { label: string; value: number; suffix: string };
export const STATS: StatItem[] = [
  { label: 'Years Experience', value: 5, suffix: '+' },
  { label: 'Users Scaled', value: 12, suffix: 'M+' },
  { label: 'Uptime Achieved', value: 99.99, suffix: '%' },
  { label: 'Cost Reduction', value: 40, suffix: '%' },
  { label: 'Products Shipped', value: 10, suffix: '+' },
];

export type ServiceItem = { icon: React.ReactNode; title: string; desc: string };
export const SERVICES: ServiceItem[] = [
  { icon: React.createElement(Code2, { size: 32 }), title: 'Full Stack Web Applications', desc: 'End-to-end development using React, Node.js, and modern databases. Scalable architectures built for growth.' },
  { icon: React.createElement(Zap, { size: 32 }), title: 'Real-Time Systems & Chat Apps', desc: 'Low-latency applications using Socket.IO, Kafka, and WebRTC for gaming, trading, or communication.' },
  { icon: React.createElement(MessageSquare, { size: 32 }), title: 'Telegram Bots & Mini Apps', desc: 'Interactive Telegram mini-apps with Web3 integration, payment gateways, and complex game loops.' },
  { icon: React.createElement(Bot, { size: 32 }), title: 'AI-Powered Automation', desc: 'Integrating Gemini AI, OpenAI, and custom LLM pipelines to automate workflows and generate content.' },
  { icon: React.createElement(Database, { size: 32 }), title: 'REST API & Backend Development', desc: 'Robust, secure, and well-documented (Swagger) APIs built with Express.js, Laravel, or Next.js.' },
  { icon: React.createElement(Blocks, { size: 32 }), title: 'Web3 & Blockchain Integration', desc: 'Wallet connections, smart contract interactions, and decentralized application (dApp) development.' },
];

export type TestimonialItem = { name: string; role: string; content: string; rating: number; placeholder: boolean };
export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Your Name Could Be Here',
    role: 'Future Client',
    content: "Let's build something amazing together. I'm ready to bring my 5+ years of full-stack expertise to your next big idea.",
    rating: 5,
    placeholder: true,
  },
];

export const ROLES: string[] = [
  'Full Stack Developer',
  'Tech Lead & Team Builder',
  'AI Integration Expert',
  'Real-Time Systems Architect',
];

export type LayerConfig = {
  label: string;
  radiusFactor: number;
  duration: number;
  reverse: boolean;
  ringClass: string;
  color: string;
  skills: { icon: string; color: string; label: string; angle: number }[];
};

export const LAYER_CONFIGS: LayerConfig[] = [
  {
    label: 'Frontend',
    radiusFactor: 0.17,
    duration: 50,
    reverse: false,
    ringClass: 'hero-ring-frontend',
    color: 'rgba(99,102,241,0.35)',
    skills: [
      { icon: 'react-plain', color: '#61DAFB', label: 'React.js', angle: 0 },
      { icon: 'nextjs-plain', color: '#000000', label: 'Next.js', angle: 120 },
      { icon: 'typescript-plain', color: '#3178C6', label: 'TypeScript', angle: 240 },
    ],
  },
  {
    label: 'Backend',
    radiusFactor: 0.3,
    duration: 70,
    reverse: true,
    ringClass: 'hero-ring-backend',
    color: 'rgba(139,92,246,0.25)',
    skills: [
      { icon: 'nodejs-plain', color: '#539E43', label: 'Node.js', angle: 0 },
      { icon: 'express-original-wordmark', color: '#000000', label: 'Express.js', angle: 90 },
      { icon: 'graphql-plain', color: '#E10098', label: 'GraphQL', angle: 180 },
      { icon: 'socketio-original', color: '#000000', label: 'Socket.IO', angle: 270 },
    ],
  },
  {
    label: 'Database',
    radiusFactor: 0.42,
    duration: 55,
    reverse: false,
    ringClass: 'hero-ring-database',
    color: 'rgba(168,85,247,0.20)',
    skills: [
      { icon: 'mongodb-plain', color: '#47A248', label: 'MongoDB', angle: 0 },
      { icon: 'postgresql-plain', color: '#4169E1', label: 'PostgreSQL', angle: 90 },
      { icon: 'mysql-plain', color: '#4479A1', label: 'MySQL', angle: 180 },
      { icon: 'redis-plain', color: '#DC382D', label: 'Redis', angle: 270 },
    ],
  },
  {
    label: 'DevOps / Cloud',
    radiusFactor: 0.5,
    duration: 90,
    reverse: true,
    ringClass: 'hero-ring-devops',
    color: 'rgba(236,72,153,0.15)',
    skills: [
      { icon: 'docker-plain', color: '#2496ED', label: 'Docker', angle: 0 },
      { icon: 'amazonwebservices-plain-wordmark', color: '#FF9900', label: 'AWS', angle: 72 },
      { icon: 'nginx-plain', color: '#009639', label: 'Nginx', angle: 144 },
      { icon: 'github-plain', color: '#000000', label: 'GitHub', angle: 216 },
      { icon: 'linux-plain', color: '#FCC624', label: 'Linux', angle: 288 },
    ],
  },
];

export const LOADING_MESSAGES: string[] = ['Initializing...', 'Loading projects...', 'Almost ready...'];
