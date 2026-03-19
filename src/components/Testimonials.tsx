import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: "Your Name Could Be Here",
      role: "Future Client",
      content: "Let's build something amazing together. I'm ready to bring my 5+ years of full-stack expertise to your next big idea.",
      rating: 5,
      placeholder: true
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative bg-transparent">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-glow">
            Client <span className="text-gradient">Testimonials</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 max-w-2xl mx-auto gap-6 md:gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative p-8 glass-card box-glow-hover transition-all duration-300 ${
                testimonial.placeholder ? 'border-dashed border-violet/30' : ''
              }`}
            >
              <Quote className="absolute top-6 right-6 text-white/5" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-violet text-violet" />
                ))}
              </div>
              
              <p className={`text-lg leading-relaxed mb-8 ${testimonial.placeholder ? 'text-slate-500 italic' : 'text-slate-300'}`}>
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-violet/10 border border-violet/20 flex items-center justify-center text-slate-500 font-display">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className={`font-bold ${testimonial.placeholder ? 'text-slate-500' : 'text-white'}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
