import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';

export function Stats() {
  const stats = [
    { label: "Years Experience", value: 5, suffix: "+" },
    { label: "Users Scaled", value: 12, suffix: "M+" },
    { label: "Uptime Achieved", value: 99.99, suffix: "%" },
    { label: "Cost Reduction", value: 40, suffix: "%" },
    { label: "Products Shipped", value: 10, suffix: "+" },
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ label, value, suffix, delay }: { label: string; value: number; suffix: string; delay: number; key?: number | string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center text-center px-4"
    >
      <div className="stats-number text-3xl md:text-4xl font-display font-bold text-white mb-2 text-glow">
        {Number.isInteger(value) ? Math.floor(count) : count.toFixed(2)}{suffix}
      </div>
      <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}
