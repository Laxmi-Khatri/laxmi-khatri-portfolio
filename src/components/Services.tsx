import { motion } from 'motion/react';
import { Code2, Zap, MessageSquare, Bot, Database, Blocks } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Code2 size={32} />,
      title: "Full Stack Web Applications",
      desc: "End-to-end development using React, Node.js, and modern databases. Scalable architectures built for growth."
    },
    {
      icon: <Zap size={32} />,
      title: "Real-Time Systems & Chat Apps",
      desc: "Low-latency applications using Socket.IO, Kafka, and WebRTC for gaming, trading, or communication."
    },
    {
      icon: <MessageSquare size={32} />,
      title: "Telegram Bots & Mini Apps",
      desc: "Interactive Telegram mini-apps with Web3 integration, payment gateways, and complex game loops."
    },
    {
      icon: <Bot size={32} />,
      title: "AI-Powered Automation",
      desc: "Integrating Gemini AI, OpenAI, and custom LLM pipelines to automate workflows and generate content."
    },
    {
      icon: <Database size={32} />,
      title: "REST API & Backend Development",
      desc: "Robust, secure, and well-documented (Swagger) APIs built with Express.js, Laravel, or Next.js."
    },
    {
      icon: <Blocks size={32} />,
      title: "Web3 & Blockchain Integration",
      desc: "Wallet connections, smart contract interactions, and decentralized application (dApp) development."
    }
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-glow">
            What I Can Build <span className="text-gradient">For You</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 glass-card box-glow-hover transition-all duration-300 flex flex-col h-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-violet/10 flex items-center justify-center text-violet mb-6 group-hover:scale-110 transition-transform duration-300 border border-violet/20">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-display font-bold text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                {service.desc}
              </p>
              
              <div className="flex items-center justify-end mt-auto pt-6 border-t border-white/10">
                <a href="#contact" className="px-6 py-2 rounded-full bg-violet/10 text-sm font-semibold text-violet hover:bg-gradient-accent hover:text-white hover:shadow-[0_0_15px_rgba(139,92,246,0.6)] transition-all flex items-center gap-2 min-h-[44px]">
                  Get Quote <span>→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
