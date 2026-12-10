import React from 'react';
import { Github, Mail, Linkedin } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

export default function Footer({ name, footer }) {
  return (
    <footer className="relative z-10 border-t border-zinc-800/80 mt-12 bg-[#0c0d0e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="text-zinc-300 font-medium">{name}</span>
          <span>—</span>
          <span>{footer.role}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-zinc-500">{footer.loc}</span>
          <span>•</span>
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-white transition-colors duration-150 flex items-center gap-1"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <span>•</span>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-[#0a66c2] transition-colors duration-150 flex items-center gap-1"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
          <span>•</span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="text-zinc-400 hover:text-white transition-colors duration-150 flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
