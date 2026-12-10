import React from 'react';
import { Calendar, ShieldCheck } from 'lucide-react';

export default function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider">01 //</span>
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-medium">
          {experience.sectionLabel}
        </h2>
        <div className="flex-1 h-px bg-zinc-800/70 ml-2" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {experience.cards.map((card) => (
          <div
            key={card.role}
            className="p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                {card.isCurrent ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-mono text-xs bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">
                    <Calendar className="w-3 h-3" />
                    {card.period}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-mono text-xs bg-zinc-900 text-zinc-400 border border-zinc-800">
                    <ShieldCheck className="w-3 h-3 text-zinc-400" />
                    {card.period}
                  </span>
                )}
                <span className="font-mono text-xs text-zinc-400">{card.badge}</span>
              </div>

              <h3
                className={`text-lg sm:text-xl font-bold text-white transition-colors duration-150 ${
                  card.isCurrent ? 'group-hover:text-emerald-300' : 'group-hover:text-zinc-200'
                }`}
              >
                {card.role}
              </h3>

              <div className="text-xs font-mono text-zinc-400 mt-0.5 mb-3 flex items-center gap-1.5">
                <span className="text-zinc-300">{card.org}</span>
                <span>•</span>
                <span>{card.place}</span>
              </div>

              <div
                className={`p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/70 mb-4 font-mono text-xs ${
                  card.isCurrent ? 'text-emerald-400/90' : 'text-zinc-400'
                }`}
              >
                {card.focus}
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">{card.desc}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800/70 flex flex-wrap gap-1.5">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
