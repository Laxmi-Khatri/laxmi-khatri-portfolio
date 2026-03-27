'use client'
import React from 'react';
import { Sparkles, Bot, Hexagon } from 'lucide-react';
import { TECH_ROW_1, TECH_ROW_2 } from '../data/constants';

const row1 = TECH_ROW_1;
const row2 = TECH_ROW_2;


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
