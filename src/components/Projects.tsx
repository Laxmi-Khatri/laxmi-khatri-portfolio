import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: "Telegram Web App Games",
      metric: "12 Million Users",
      desc: "Architected full game loop: tapping, quests, mining levels, social verifications, leaderboards, and crypto wallet withdrawal across 4 live bots.",
      tech: ["Node.js", "TypeScript", "Kafka", "React", "MongoDB"],
      link: "https://t.me/DanukiKai_bot",
      highlight: true
    },
    {
      title: "CoinShorts - AI Crypto News",
      metric: "500+ Articles/Day",
      desc: "Aggregated news pipeline using Gemini AI to rewrite articles with sentiment tagging under 60 words. White-labeled for enterprise clients.",
      tech: ["Gemini AI", "GraphQL", "AWS S3", "React", "Node.js"],
      link: "https://app.coinshorts.in"
    },
    {
      title: "Multi-Game Casino Platform",
      metric: "50,000+ Active Players",
      desc: "Real-money platform featuring Dragon Tiger, Poker, Roulette, and more. Sub-100ms game response time with Agora voice messaging.",
      tech: ["Socket.IO", "MongoDB", "Agora", "Express.js"],
      link: "https://gold3patti.com"
    },
    {
      title: "Real-Time Sports Wagering",
      metric: "Live Betting",
      desc: "Live bet markets, profit/loss visibility, casino API integration, and multi-level operator settlement with Swagger documented endpoints.",
      tech: ["Node.js", "Socket.IO", "React", "Swagger"],
      link: "https://run999.live"
    },
    {
      title: "Stack Voice - Group Calling",
      metric: "RBAC Hierarchy",
      desc: "Multi-room voice app with super admin/admin/user roles, invite links, real-time blocking, and quota management.",
      tech: ["Agora SDK", "Node.js", "MongoDB", "Socket.IO"],
      link: "#"
    },
    {
      title: "Home Lab Collection Platform",
      metric: "Automated Workflow",
      desc: "Full-stack sample collection platform with Twilio WhatsApp API for order notifications and back-office portal.",
      tech: ["PHP", "MySQL", "Twilio API", "JavaScript"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-glow">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-accent rounded-full" />
          </div>
          <p className="text-slate-400 max-w-md">
            A selection of production-grade applications I've built and scaled.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any; index: number; key?: number | string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`project-card group relative flex flex-col justify-between p-8 glass-card box-glow-hover transition-all duration-300 hover:-translate-y-2 ${
        project.highlight ? 'border-violet/50 shadow-[0_0_30px_rgba(139,92,246,0.25)]' : ''
      }`}
    >
      <div>
        <div className="flex justify-between items-start mb-6">
          <div className="project-metric inline-flex items-center px-3 py-1 rounded-full bg-violet/10 border border-violet/20 text-xs font-medium text-violet-light">
            {project.metric}
          </div>
          <div className="flex gap-3">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:text-glow transition-colors p-2 -m-2">
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
        
        <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-violet transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {project.desc}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/10">
        {project.tech.map((t: string, i: number) => (
          <span key={i} className="text-xs font-mono text-slate-300">
            {t}{i < project.tech.length - 1 ? ' •' : ''}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
