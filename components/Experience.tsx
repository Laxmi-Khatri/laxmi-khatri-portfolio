'use client'
import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/constants';

export function Experience() {
  const experiences = EXPERIENCES;

  return (
    <section id="experience" className="py-24 relative bg-transparent">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-glow">
            Professional <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#7c3aed] to-[#a21caf] opacity-50" />

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-6 md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-4px] md:left-[28px] top-2 w-2 h-2 rounded-full bg-violet ring-4 ring-space shadow-[0_0_10px_rgba(139,92,246,0.8)] animate-pulse" />
                
                <div className="p-5 md:p-8 glass-card box-glow-hover transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-display font-bold text-white mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-violet font-medium">
                        <Briefcase size={16} />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400 bg-violet/10 px-3 py-1.5 rounded-full border border-violet/20 w-fit">
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                  </div>
                  
                  <ul className="space-y-3">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="text-slate-300 text-sm leading-relaxed flex items-start gap-3">
                        <span className="text-violet mt-1.5 text-[10px]">▶</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
