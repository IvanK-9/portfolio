import React from 'react';
import { Github, Mail, Linkedin, Clock, Globe } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

export default function Header({ nav, lang, onToggleLang, stockholmTime }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0c0d0e]/85 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded border border-zinc-800 bg-zinc-900/80 text-zinc-200">
            IK // DEV
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            sys.status: nominal
          </span>
          <span className="hidden md:inline-flex items-center gap-1 font-mono text-xs text-zinc-400 pl-2 border-l border-zinc-800">
            <Clock className="w-3 h-3 text-emerald-400" />
            <span>{stockholmTime || 'Stockholm (CET)'}</span>
          </span>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          <a
            href="#experience"
            className="hidden sm:inline-block px-2 sm:px-2.5 py-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150 rounded hover:bg-zinc-850"
          >
            {nav.experience}
          </a>
          <a
            href="#projects"
            className="hidden sm:inline-block px-2 sm:px-2.5 py-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150 rounded hover:bg-zinc-850"
          >
            {nav.projects}
          </a>
          <a
            href="#vibe"
            className="hidden sm:inline-block px-2 sm:px-2.5 py-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150 rounded hover:bg-zinc-850"
          >
            {nav.vibe}
          </a>
          <div className="w-px h-4 bg-zinc-800 mx-1 hidden sm:block" />

          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-zinc-800 bg-zinc-900/80 hover:border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white transition-colors duration-150"
            aria-label="Switch language"
            title={lang === 'en' ? 'Переключить на русский' : 'Switch to English'}
          >
            <Globe className="w-3 h-3 text-emerald-400" />
            <span>{lang === 'en' ? 'EN' : 'RU'}</span>
          </button>

          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-850 rounded transition-colors duration-150"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 text-zinc-400 hover:text-[#0a66c2] hover:bg-zinc-850 rounded transition-colors duration-150"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-850 rounded transition-colors duration-150"
            aria-label="Email Ivan"
          >
            <Mail className="w-4 h-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
