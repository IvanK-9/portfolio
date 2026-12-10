import React from 'react';
import {
  ArrowUpRight,
  Github,
  Terminal,
  Layers,
  Database,
  Server,
  Cpu,
  GitBranch,
  ShieldCheck,
  Code2,
} from 'lucide-react';

const HIGHLIGHT_ICONS = {
  server: Server,
  database: Database,
  terminal: Terminal,
  layers: Layers,
  code2: Code2,
  shield: ShieldCheck,
  cpu: Cpu,
  git: GitBranch,
};

export default function ProjectCard({ project, highlightsLabel, sourceLabel }) {
  return (
    <div className="p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs text-emerald-400 font-medium">
              {project.category}
            </span>
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-white p-1 rounded transition-colors duration-150 inline-flex items-center gap-1 text-xs font-mono"
            aria-label={project.aria}
          >
            <Github className="w-3.5 h-3.5" />
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
          </a>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-150">
          {project.title}
        </h3>

        <p className="text-sm text-zinc-300 leading-relaxed mb-5">{project.desc}</p>

        <div className="space-y-2 mb-6">
          <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">
            {highlightsLabel}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            {project.highlights.map(({ iconKey, label }) => {
              const Icon = HIGHLIGHT_ICONS[iconKey] || Code2;
              return (
                <div
                  key={label}
                  className="p-2 rounded bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 flex items-center gap-1.5"
                >
                  <Icon className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-800/70 flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-400"
            >
              {badge}
            </span>
          ))}
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150"
        >
          <span>{sourceLabel}</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
