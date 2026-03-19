import React from 'react';
import { Sparkles, Bot, Hexagon } from 'lucide-react';

const row1 = [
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

const row2 = [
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

const Badge: React.FC<{ item: any }> = ({ item }) => {
  return (
    <div className="flex items-center gap-2 md:gap-3 px-3 md:px-4 h-[36px] md:h-[44px] rounded-full bg-violet/10 border border-violet/25 shrink-0 mx-2 md:mx-3">
      {item.lucide ? (
        <item.lucide className="w-4 h-4 md:w-5 md:h-5" color={item.color} />
      ) : (
        <img 
          src={item.icon} 
          alt={item.name} 
          className={`w-4 h-4 md:w-5 md:h-5 object-contain ${item.invert ? 'invert' : ''}`} 
        />
      )}
      <span className="text-white font-medium text-xs md:text-sm whitespace-nowrap">{item.name}</span>
    </div>
  );
};

export function TechMarquee() {
  return (
    <section className="marquee-section py-8 bg-transparent border-y border-violet/20 overflow-hidden relative">
      <div 
        className="flex flex-col gap-6 relative z-0"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
        }}
      >
        {/* Row 1 - Left to Right */}
        <div className="flex w-max animate-[marquee-left_60s_linear_infinite] md:animate-[marquee-left_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[...row1, ...row1, ...row1].map((item, idx) => (
            <Badge key={`r1-${idx}`} item={item} />
          ))}
        </div>

        {/* Row 2 - Right to Left */}
        <div className="flex w-max animate-[marquee-right_60s_linear_infinite] md:animate-[marquee-right_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[...row2, ...row2, ...row2].map((item, idx) => (
            <Badge key={`r2-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
