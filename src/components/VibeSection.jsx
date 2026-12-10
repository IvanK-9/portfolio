import React from 'react';
import {
  ArrowUpRight,
  Mail,
  Linkedin,
  Check,
  Copy,
  AlertCircle,
  Camera,
  Music,
  Sprout,
  Film,
  MapPin,
  Clock,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

const HOBBY_ICONS = {
  camera: Camera,
  music: Music,
  sprout: Sprout,
  film: Film,
};

export default function VibeSection({ vibe, dispatch, stockholmTime, copyStatus, onCopyEmail }) {
  return (
    <section id="vibe" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Hobbies / Vibe Card (8 cols) */}
      <div className="lg:col-span-8 p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider">03 //</span>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-medium">
              {vibe.sectionLabel}
            </span>
          </div>
          <span className="font-mono text-xs text-zinc-400">{vibe.contextTag}</span>
        </div>

        <p className="text-sm text-zinc-400 mb-5">{vibe.subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {vibe.hobbies.map(({ iconKey, title, sub, desc }) => {
            const Icon = HOBBY_ICONS[iconKey] || Camera;
            return (
              <div
                key={title}
                className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex items-start gap-3.5 group/hobby"
              >
                <div className="p-2.5 rounded-lg bg-zinc-850 border border-zinc-800 text-zinc-300 group-hover/hobby:text-emerald-400 transition-colors duration-150">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{title}</h4>
                  <p className="text-xs font-mono text-zinc-400 mt-0.5">{sub}</p>
                  <p className="text-xs text-zinc-400 mt-1">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Contact & Dispatch Card (4 cols) */}
      <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {dispatch.header}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-950/50 border border-emerald-500/30 text-emerald-300">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>{stockholmTime || 'CET / CEST'}</span>
            </span>
          </div>

          <h3 className="text-lg font-bold text-white mb-2">{dispatch.title}</h3>
          <p className="text-xs text-zinc-400 leading-relaxed mb-4">{dispatch.desc}</p>

          <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800/80 font-mono text-xs text-zinc-400 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
            <span>{dispatch.loc}</span>
          </div>

          <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800 font-mono text-xs text-zinc-200 break-all mb-4">
            {CONTACT_INFO.email}
          </div>
        </div>

        <div className="space-y-2">
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0a66c2]/10 border border-[#0a66c2]/30 text-sky-300 hover:bg-[#0a66c2]/20 font-mono text-xs transition-colors duration-150"
          >
            <Linkedin className="w-3.5 h-3.5 text-[#0a66c2]" />
            <span>{dispatch.linkedinBtn}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onCopyEmail}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 font-mono text-xs transition-colors duration-150"
          >
            {copyStatus === 'copied' && (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{dispatch.copiedBtn}</span>
              </>
            )}
            {copyStatus === 'error' && (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-300">{dispatch.copyFailedBtn}</span>
              </>
            )}
            {copyStatus === 'idle' && (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{dispatch.copyBtn}</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 font-mono text-xs transition-colors duration-150"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{dispatch.mailBtn}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
