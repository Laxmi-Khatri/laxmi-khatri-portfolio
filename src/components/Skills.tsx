import { motion } from 'motion/react';

export function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["JavaScript (ES6+)", "TypeScript", "PHP", "HTML5", "CSS3", "SQL"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "Laravel"]
    },
    {
      title: "Frontend",
      skills: ["React.js", "Next.js", "Angular", "Tailwind CSS", "jQuery"]
    },
    {
      title: "Databases",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase Firestore", "Supabase"]
    },
    {
      title: "Cloud & DevOps",
      skills: ["Docker", "AWS (S3, EC2)", "GitHub Actions", "Linux Server Admin", "Nginx", "Render"]
    },
    {
      title: "AI & Blockchain",
      skills: ["Gemini AI", "OpenAI API", "Web3", "Telegram Mini Apps", "Prompt Engineering"]
    },
    {
      title: "API & Messaging",
      skills: ["REST APIs", "GraphQL", "Socket.IO", "Kafka", "Swagger/OpenAPI", "Agora SDK"]
    },
    {
      title: "Security",
      skills: ["JWT", "OAuth2", "RBAC", "OWASP Top 10", "HTTPS/TLS"]
    },
    {
      title: "Tools",
      skills: ["Git/GitHub", "Postman", "Docker", "VS Code", "PM2", "Jest"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-transparent">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-glow">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 glass-card box-glow-hover transition-all group"
            >
              <h3 className="text-xl font-display font-semibold text-white mb-6 group-hover:text-violet transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="skill-badge px-3 py-1.5 text-sm font-medium text-violet-light bg-violet/15 rounded-lg border border-violet/30 hover:bg-violet/25 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
