import React from 'react';
import ProjectCard from './ProjectCard';

export default function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider">02 //</span>
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-medium">
          {projects.sectionLabel}
        </h2>
        <div className="flex-1 h-px bg-zinc-800/70 ml-2" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.items.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            highlightsLabel={projects.highlightsLabel}
            sourceLabel={projects.sourceLabel}
          />
        ))}
      </div>
    </section>
  );
}
