import React from 'react';
import {
  ArrowUpRight,
  Github,
  Mail,
  Linkedin,
  Check,
  Copy,
  AlertCircle,
  Terminal,
  Cpu,
  MapPin,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

export default function HeroSection({ hero, specs, copyStatus, onCopyEmail }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Main Hero Card (8 cols) */}
      <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl sm:rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-mono mb-6 max-w-full flex-wrap">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span>☀️ {hero.status}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-2">
            {hero.name}
          </h1>

          <p className="font-mono text-sm sm:text-base text-zinc-400 font-medium tracking-wide flex items-center gap-2 mb-6">
            <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{hero.title}</span>
          </p>

          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
            {hero.description}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-800/70 flex flex-wrap items-center gap-3">
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-all duration-150 shadow-sm"
          >
            <Github className="w-4 h-4" />
            <span>{hero.github}</span>
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-150" />
          </a>

          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-700 text-sm font-medium transition-colors duration-150"
          >
            <Linkedin className="w-4 h-4 text-[#0a66c2] group-hover/btn:text-white transition-colors duration-150" />
            <span>{hero.linkedin}</span>
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-150" />
          </a>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-700 text-sm font-medium transition-colors duration-150"
          >
            <Mail className="w-4 h-4 text-zinc-400 group-hover/btn:text-white" />
            <span>{hero.contact}</span>
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-150" />
          </a>

          <button
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs font-mono text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition-colors duration-150"
            title={hero.copy}
          >
            {copyStatus === 'copied' && (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-mono">{hero.copied}</span>
              </>
            )}
            {copyStatus === 'error' && (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-400 font-mono">{hero.copyFailed}</span>
              </>
            )}
            {copyStatus === 'idle' && (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" />
                <span>{hero.copy}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Side Spec Card: Core Architecture & Mindset (4 cols) */}
      <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-zinc-300" />
              {specs.header}
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>

          <div className="space-y-4">
            {specs.items.map((item) => (
              <div key={item.code} className="group/item">
                <div className="text-xs font-mono text-emerald-400/90 mb-0.5">{item.code}</div>
                <div className="text-sm font-semibold text-white">{item.title}</div>
                <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-emerald-400" />
            {specs.loc}
          </span>
          <span>{specs.lia}</span>
        </div>
      </div>
    </section>
  );
}
